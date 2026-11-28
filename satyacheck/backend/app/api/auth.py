"""
SatyaCheck — Authentication & Session Management Router
POST /api/auth/login     — Authenticate user & return JWT
POST /api/auth/logout    — Invalidate token (client-side for JWT)
GET  /api/auth/me        — Return current user from JWT
POST /api/auth/register  — Admin-only: create new user
"""
import logging
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel, ConfigDict
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update

from app.core.database import get_db
from app.core.security import (
    hash_password, verify_password,
    create_access_token, get_current_user, require_admin
)
from app.models.user import User

logger = logging.getLogger(__name__)
router = APIRouter()


# ── Schemas ───────────────────────────────────────────────────────────────────
class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    email: str
    password: str
    name: str
    role: str = "viewer"
    designation: Optional[str] = None
    state: Optional[str] = None
    avatar: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str
    designation: Optional[str]
    state: Optional[str]
    avatar: Optional[str]

    model_config = ConfigDict(from_attributes=True)


# ── Endpoints ─────────────────────────────────────────────────────────────────
@router.post("/login")
async def login(req: LoginRequest, db: AsyncSession = Depends(get_db)):
    email = req.email.strip().lower()
    result = await db.execute(select(User).where(User.email == email, User.is_active == True))
    user = result.scalar_one_or_none()

    if not user or not verify_password(req.password, user.password_hash):
        logger.warning("Failed login attempt for email: %s", email)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    # Update last login
    await db.execute(
        update(User).where(User.id == user.id).values(last_login=datetime.now(timezone.utc))
    )

    token = create_access_token({"sub": user.id, "role": user.role, "email": user.email})

    logger.info("Successful login for user %s (%s)", user.email, user.role)
    return {
        "access_token": token,
        "token_type": "bearer",
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role,
        "designation": user.designation,
        "state": user.state,
        "avatar": user.avatar,
        "lastLogin": datetime.now(timezone.utc).isoformat(),
    }


@router.get("/me")
async def get_me(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "role": current_user.role,
        "designation": current_user.designation,
        "state": current_user.state,
        "avatar": current_user.avatar,
    }


@router.post("/logout")
async def logout():
    return {"status": "logged_out"}


@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(
    req: RegisterRequest,
    db: AsyncSession = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    """Admin-only endpoint to create new ECI user accounts."""
    email = req.email.strip().lower()
    existing = await db.execute(select(User).where(User.email == email))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

    if req.role not in ("admin", "analyst", "viewer"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid role")

    user = User(
        email=email,
        name=req.name,
        password_hash=hash_password(req.password),
        role=req.role,
        designation=req.designation,
        state=req.state,
        avatar=req.avatar or req.name[:2].upper(),
    )
    db.add(user)
    await db.flush()
    logger.info("New user created: %s (role=%s)", email, req.role)
    return {"id": user.id, "email": user.email, "role": user.role, "name": user.name}
