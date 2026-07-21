"""add hotel contact fields

Revision ID: b7312c4e9f01
Revises: a5249ef8112b
Create Date: 2026-07-21 16:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "b7312c4e9f01"
down_revision: Union[str, Sequence[str], None] = "a5249ef8112b"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.batch_alter_table("hotels", schema=None) as batch_op:
        batch_op.add_column(
            sa.Column("address", sa.String(length=512), nullable=False, server_default="")
        )
        batch_op.add_column(
            sa.Column("phone", sa.String(length=32), nullable=False, server_default="")
        )
        batch_op.add_column(sa.Column("website_url", sa.String(length=1024), nullable=True))
        batch_op.add_column(sa.Column("directions_url", sa.String(length=1024), nullable=True))


def downgrade() -> None:
    with op.batch_alter_table("hotels", schema=None) as batch_op:
        batch_op.drop_column("directions_url")
        batch_op.drop_column("website_url")
        batch_op.drop_column("phone")
        batch_op.drop_column("address")
