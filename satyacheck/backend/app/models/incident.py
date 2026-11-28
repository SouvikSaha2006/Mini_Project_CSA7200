"""
SatyaCheck — Incident ORM Model
"""
from sqlalchemy import Column, String, DateTime, Text, Boolean, Float
from sqlalchemy.sql import func
import uuid
from app.core.database import Base


class Incident(Base):
    __tablename__ = "incidents"

    id               = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at       = Column(DateTime(timezone=True), server_default=func.now())

    verification_id  = Column(String, nullable=True)
    incident_type    = Column(String)   # video_deepfake | voice_clone | image_forgery | screenshot_forgery

    severity         = Column(String, default="medium")  # low | medium | high | critical
    state            = Column(String, nullable=True)
    constituency     = Column(String, nullable=True)
    subject_name     = Column(String, nullable=True)

    estimated_reach  = Column(Float, default=0)
    platforms        = Column(String, nullable=True)     # comma-separated: WA,FB,YT

    mcc_filed        = Column(Boolean, default=False)
    takedown_filed   = Column(Boolean, default=False)
    resolved         = Column(Boolean, default=False)

    notes            = Column(Text, nullable=True)
    perceptual_hash  = Column(String, nullable=True, index=True)
