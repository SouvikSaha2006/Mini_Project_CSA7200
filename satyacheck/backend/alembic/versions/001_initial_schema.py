"""Initial schema — all tables

Revision ID: 001_initial_schema
Revises:
Create Date: 2026-10-31
"""
from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa

revision: str = "001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Users table
    op.create_table(
        "users",
        sa.Column("id", sa.String, primary_key=True),
        sa.Column("email", sa.String, nullable=False, unique=True),
        sa.Column("name", sa.String, nullable=False),
        sa.Column("password_hash", sa.String, nullable=False),
        sa.Column("role", sa.String, default="viewer"),
        sa.Column("designation", sa.String, nullable=True),
        sa.Column("state", sa.String, nullable=True),
        sa.Column("avatar", sa.String, nullable=True),
        sa.Column("is_active", sa.Boolean, default=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("last_login", sa.DateTime(timezone=True), nullable=True),
    )
    op.create_index("ix_users_email", "users", ["email"])

    # Verifications table
    op.create_table(
        "verifications",
        sa.Column("id", sa.String, primary_key=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("file_name", sa.String, nullable=True),
        sa.Column("file_type", sa.String, nullable=True),
        sa.Column("language", sa.String, nullable=True),
        sa.Column("source", sa.String, default="web"),
        sa.Column("verdict", sa.String, nullable=True),
        sa.Column("confidence", sa.Float, nullable=True),
        sa.Column("facial_score", sa.Float, nullable=True),
        sa.Column("audio_score", sa.Float, nullable=True),
        sa.Column("lipsync_score", sa.Float, nullable=True),
        sa.Column("blink_score", sa.Float, nullable=True),
        sa.Column("subject_name", sa.String, nullable=True),
        sa.Column("constituency", sa.String, nullable=True),
        sa.Column("state", sa.String, nullable=True),
        sa.Column("is_reported", sa.Boolean, default=False),
        sa.Column("report_notes", sa.Text, nullable=True),
        sa.Column("perceptual_hash", sa.String, nullable=True),
        sa.Column("artifacts_detected", sa.Text, nullable=True),
    )
    op.create_index("ix_verifications_perceptual_hash", "verifications", ["perceptual_hash"])

    # Candidates table
    op.create_table(
        "candidates",
        sa.Column("id", sa.String, primary_key=True),
        sa.Column("name", sa.String, nullable=False),
        sa.Column("party", sa.String, nullable=True),
        sa.Column("state", sa.String, nullable=True),
        sa.Column("constituency", sa.String, nullable=True),
        sa.Column("languages", sa.String, nullable=True),
        sa.Column("face_enrolled", sa.Boolean, default=False),
        sa.Column("voice_enrolled", sa.Boolean, default=False),
        sa.Column("deepfake_count", sa.Integer, default=0),
        sa.Column("risk_level", sa.String, default="low"),
        sa.Column("face_frames", sa.Integer, default=0),
        sa.Column("voice_minutes", sa.Integer, default=0),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # Incidents table
    op.create_table(
        "incidents",
        sa.Column("id", sa.String, primary_key=True),
        sa.Column("incident_type", sa.String, nullable=True),
        sa.Column("state", sa.String, nullable=True),
        sa.Column("constituency", sa.String, nullable=True),
        sa.Column("severity", sa.String, default="medium"),
        sa.Column("estimated_reach", sa.Integer, default=0),
        sa.Column("mcc_filed", sa.Boolean, default=False),
        sa.Column("resolved", sa.Boolean, default=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )


def downgrade() -> None:
    op.drop_table("incidents")
    op.drop_table("candidates")
    op.drop_table("verifications")
    op.drop_table("users")
