"""
SatyaCheck — Detection API Router
POST /api/detect/upload   — upload and analyze media
POST /api/detect/url      — detect from URL (requires yt-dlp)
GET  /api/detect/recent   — recent verifications (paginated)
GET  /api/detect/{id}     — get verification result
"""
import json
import logging
import os
import uuid
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc

from app.core.database import get_db
from app.core.config import settings
from app.models.verification import Verification
from app.services.detection import detection_service

logger = logging.getLogger(__name__)
router = APIRouter()

ALLOWED_EXTENSIONS = {
    "video": [".mp4", ".mov", ".avi", ".mkv", ".webm"],
    "audio": [".mp3", ".wav", ".ogg", ".m4a", ".aac"],
    "image": [".jpg", ".jpeg", ".png", ".webp"],
}


def get_file_type(filename: str) -> str:
    ext = Path(filename).suffix.lower()
    for ftype, exts in ALLOWED_EXTENSIONS.items():
        if ext in exts:
            return ftype
    raise HTTPException(
        status_code=400,
        detail=f"Unsupported file format '{ext or 'unknown'}'. Allowed: MP4, MOV, AVI, MKV, WEBM, MP3, WAV, OGG, M4A, AAC, JPG, PNG, WEBP.",
    )


async def _check_duplicate(db: AsyncSession, perceptual_hash: Optional[str]):
    """Return existing verification if same content already analyzed."""
    if not perceptual_hash:
        return None
    result = await db.execute(
        select(Verification)
        .where(Verification.perceptual_hash == perceptual_hash)
        .order_by(desc(Verification.created_at))
        .limit(1)
    )
    return result.scalar_one_or_none()


def _serialize_artifacts(artifacts: list) -> str:
    return json.dumps(artifacts)

def _deserialize_artifacts(raw: Optional[str]) -> list:
    if not raw:
        return []
    try:
        return json.loads(raw)
    except Exception:
        return []


def _build_verification_response(v: Verification) -> dict:
    return {
        "id": v.id,
        "file_name": v.file_name,
        "file_type": v.file_type,
        "language": v.language,
        "verdict": v.verdict,
        "confidence": round((v.confidence or 0) * 100, 1),
        "scores": {
            "facial_boundary":    round((v.facial_score  or 0) * 100, 1),
            "audio_authenticity": round((v.audio_score   or 0) * 100, 1),
            "lipsync":            round((v.lipsync_score or 0) * 100, 1),
            "blink_pattern":      round((v.blink_score   or 0) * 100, 1),
        },
        "artifacts_detected": _deserialize_artifacts(v.artifacts_detected),
        "subject_name": v.subject_name,
        "state": v.state,
        "created_at": v.created_at.isoformat() if v.created_at else None,
        "is_reported": v.is_reported,
        "perceptual_hash": v.perceptual_hash,
        "source": v.source,
    }


@router.post("/upload")
async def upload_and_detect(
    file: UploadFile = File(...),
    language: str = Form(default="Hindi"),
    subject_name: Optional[str] = Form(default=None),
    state: Optional[str] = Form(default=None),
    source: Optional[str] = Form(default="web"),
    db: AsyncSession = Depends(get_db),
):
    """Upload a media file and run deepfake detection."""
    max_bytes = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024
    content = await file.read()
    if len(content) > max_bytes:
        raise HTTPException(400, f"File too large. Max {settings.MAX_UPLOAD_SIZE_MB}MB")

    file_id = str(uuid.uuid4())
    filename = file.filename or "upload.mp4"
    file_type = get_file_type(filename)
    ext = Path(filename).suffix.lower()
    save_path = os.path.join(settings.UPLOAD_DIR, f"{file_id}{ext}")

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    with open(save_path, "wb") as f:
        f.write(content)

    logger.info("File uploaded: %s (%s, %d bytes)", filename, file_type, len(content))

    # Run detection
    result = await detection_service.analyze(save_path, file_type, language)

    # Save to DB
    verification = Verification(
        id=file_id,
        file_name=filename,
        file_type=file_type,
        language=language,
        source=source or "web",
        verdict=result.verdict,
        confidence=result.confidence,
        facial_score=result.facial_score,
        audio_score=result.audio_score,
        lipsync_score=result.lipsync_score,
        blink_score=result.blink_score,
        subject_name=subject_name,
        state=state,
        perceptual_hash=result.perceptual_hash,
        artifacts_detected=_serialize_artifacts(result.artifacts),
    )
    db.add(verification)
    await db.flush()

    return {
        "id": file_id,
        "file_name": filename,
        "file_type": file_type,
        "language": language,
        "subject_name": subject_name,
        "processing_time_ms": result.processing_time_ms,
        **result.to_dict(),
    }


@router.get("/recent")
async def get_recent_verifications(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    verdict: Optional[str] = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    """Return paginated recent verification results."""
    from sqlalchemy import func as sqlfunc
    query = select(Verification).order_by(desc(Verification.created_at))
    count_stmt = select(sqlfunc.count()).select_from(Verification)
    if verdict:
        query = query.where(Verification.verdict == verdict.upper())
        count_stmt = count_stmt.where(Verification.verdict == verdict.upper())

    count_q = await db.execute(count_stmt)
    total = count_q.scalar() or 0

    result = await db.execute(query.offset(offset).limit(limit))
    rows = result.scalars().all()

    return {
        "total": total,
        "offset": offset,
        "limit": limit,
        "items": [
            {
                "id": v.id,
                "file_name": v.file_name,
                "file_type": v.file_type,
                "language": v.language,
                "verdict": v.verdict,
                "confidence": round((v.confidence or 0) * 100, 1),
                "subject_name": v.subject_name,
                "state": v.state,
                "source": v.source,
                "created_at": v.created_at.isoformat() if v.created_at else None,
            }
            for v in rows
        ],
    }


@router.get("/{verification_id}")
async def get_verification(verification_id: str, db: AsyncSession = Depends(get_db)):
    """Get a specific verification result by ID."""
    result = await db.execute(select(Verification).where(Verification.id == verification_id))
    v = result.scalar_one_or_none()
    if not v:
        raise HTTPException(404, "Verification not found")
    return _build_verification_response(v)


@router.post("/url")
async def detect_from_url(payload: dict, db: AsyncSession = Depends(get_db)):
    """Detect deepfake from a URL (YouTube, direct link). Requires yt-dlp."""
    import shutil, subprocess, tempfile

    url = payload.get("url", "").strip()
    language = payload.get("language", "Hindi")

    if not url:
        raise HTTPException(400, "URL is required")

    ytdlp_path = shutil.which("yt-dlp")
    if not ytdlp_path:
        raise HTTPException(501, "URL analysis requires yt-dlp. Run: pip install yt-dlp")

    tmp_dir = tempfile.mkdtemp(prefix="satyacheck_url_")
    output_template = os.path.join(tmp_dir, "media.%(ext)s")

    try:
        proc = subprocess.run(
            [ytdlp_path, "-f", "mp4/best[ext=mp4]/best", "-o", output_template,
             "--max-filesize", f"{settings.MAX_UPLOAD_SIZE_MB}m", "--no-playlist", url],
            capture_output=True, text=True, timeout=120
        )
        if proc.returncode != 0:
            raise HTTPException(422, f"Could not download URL: {proc.stderr[:300]}")

        downloaded = [os.path.join(tmp_dir, f) for f in os.listdir(tmp_dir) if os.path.isfile(os.path.join(tmp_dir, f))]
        if not downloaded:
            raise HTTPException(422, "yt-dlp ran but no file was produced")

        save_path = downloaded[0]
        ext = Path(save_path).suffix.lower()
        file_type = get_file_type(f"media{ext}")
        file_id = str(uuid.uuid4())
        final_path = os.path.join(settings.UPLOAD_DIR, f"{file_id}{ext}")
        os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
        shutil.move(save_path, final_path)

        result = await detection_service.analyze(final_path, file_type, language)

        verification = Verification(
            id=file_id,
            file_name=url.split("?")[0][-60:],
            file_type=file_type,
            language=language,
            source="url",
            verdict=result.verdict,
            confidence=result.confidence,
            facial_score=result.facial_score,
            audio_score=result.audio_score,
            lipsync_score=result.lipsync_score,
            blink_score=result.blink_score,
            perceptual_hash=result.perceptual_hash,
            artifacts_detected=_serialize_artifacts(result.artifacts),
        )
        db.add(verification)
        await db.flush()

        return {"id": file_id, "url": url, "language": language, **result.to_dict()}

    except HTTPException:
        raise
    except subprocess.TimeoutExpired:
        raise HTTPException(504, "Download timed out. Try a shorter clip.")
    except Exception as exc:
        raise HTTPException(500, f"URL processing failed: {exc}")
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)
