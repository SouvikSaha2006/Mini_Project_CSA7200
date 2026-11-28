"""
SatyaCheck — Viral Spread Tracker API Router
GET /api/viral/fingerprints     — active deepfake fingerprints
GET /api/viral/spread/{hash}    — spread network for a hash
GET /api/viral/trending         — trending deepfakes by reach
GET /api/viral/stats            — tracker statistics
"""
import logging
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Query
from typing import Optional

logger = logging.getLogger(__name__)
router = APIRouter()

PLATFORMS = ["WhatsApp", "Facebook", "YouTube", "Telegram", "X", "Instagram"]

SEED_FINGERPRINTS = [
    {"id": "DF-2847", "hash": "a3f9b1c2", "title": "Fabricated Gujarat campaign speech",  "subject": "Senior national leader", "language": "Hindi",   "state": "Gujarat",      "estimated_reach": 3200000, "reach_delta_per_hour": 180000, "platforms": ["WhatsApp", "Facebook", "YouTube"], "severity": "critical", "detected_at": (datetime.now(timezone.utc) - timedelta(hours=6)).isoformat(),  "variants_found": 14},
    {"id": "DF-2843", "hash": "d7e2a4f8", "title": "Fabricated confession video",         "subject": "Opposition leader",      "language": "Hindi",   "state": "Delhi",        "estimated_reach": 890000,  "reach_delta_per_hour": 42000,  "platforms": ["Telegram", "X", "WhatsApp"],       "severity": "high",     "detected_at": (datetime.now(timezone.utc) - timedelta(hours=14)).isoformat(), "variants_found": 7},
    {"id": "DF-2831", "hash": "b5c1e9d3", "title": "Tamil Nadu assembly speech audio",   "subject": "State CM",               "language": "Tamil",   "state": "Tamil Nadu",   "estimated_reach": 420000,  "reach_delta_per_hour": 18000,  "platforms": ["WhatsApp", "YouTube"],             "severity": "high",     "detected_at": (datetime.now(timezone.utc) - timedelta(hours=22)).isoformat(), "variants_found": 3},
    {"id": "DF-2819", "hash": "f1a8c6b2", "title": "Voice clone audio forward",           "subject": "WB political leader",    "language": "Bengali", "state": "West Bengal",  "estimated_reach": 210000,  "reach_delta_per_hour": 7000,   "platforms": ["WhatsApp"],                        "severity": "medium",   "detected_at": (datetime.now(timezone.utc) - timedelta(hours=31)).isoformat(), "variants_found": 2},
    {"id": "DF-2804", "hash": "e9d3f5a1", "title": "Manipulated press conference image", "subject": "State BJP leader",       "language": "Marathi", "state": "Maharashtra",  "estimated_reach": 95000,   "reach_delta_per_hour": 2800,   "platforms": ["WhatsApp", "Facebook"],            "severity": "medium",   "detected_at": (datetime.now(timezone.utc) - timedelta(hours=48)).isoformat(), "variants_found": 1},
]


@router.get("/fingerprints")
async def get_fingerprints(severity: Optional[str] = Query(default=None)):
    """Return active deepfake fingerprints being tracked."""
    data = [dict(f) for f in SEED_FINGERPRINTS]
    if severity:
        data = [f for f in data if f["severity"] == severity]
    return data


@router.get("/spread/{fingerprint_id}")
async def get_spread_network(fingerprint_id: str):
    """Return spread network graph data for a specific deepfake fingerprint."""
    fp = next((f for f in SEED_FINGERPRINTS if f["id"] == fingerprint_id), None)
    if not fp:
        return {"error": "Fingerprint not found"}

    nodes = [{"id": "origin", "label": "Origin", "platform": "Telegram", "type": "source", "reach": 0}]
    edges = []

    tier1_platforms = fp["platforms"][:3]
    for i, plat in enumerate(tier1_platforms):
        node_id = f"t1_{i}"
        tier1_reach = fp["estimated_reach"] // max(len(tier1_platforms), 1)
        nodes.append({"id": node_id, "label": plat, "type": "tier1", "reach": tier1_reach})
        edges.append({"from": "origin", "to": node_id})
        for j in range(2):
            t2_id = f"t2_{i}_{j}"
            nodes.append({"id": t2_id, "label": f"{(tier1_reach // 10000)}K views", "type": "tier2", "reach": tier1_reach // 10})
            edges.append({"from": node_id, "to": t2_id})

    return {
        "fingerprint_id": fingerprint_id,
        "title": fp["title"],
        "total_reach": fp["estimated_reach"],
        "nodes": nodes,
        "edges": edges,
        "detected_at": fp["detected_at"],
    }


@router.get("/trending")
async def get_trending():
    """Top 5 deepfakes by spread velocity."""
    sorted_fps = sorted(SEED_FINGERPRINTS, key=lambda x: x["reach_delta_per_hour"], reverse=True)
    return sorted_fps[:5]


@router.get("/stats")
async def viral_stats():
    return {
        "active_fingerprints": len(SEED_FINGERPRINTS),
        "total_reach_tracked": sum(f["estimated_reach"] for f in SEED_FINGERPRINTS),
        "recompressed_copies_caught_pct": 94,
        "hash_match_latency_ms": 47,
        "active_viral_chains": 28,
    }
