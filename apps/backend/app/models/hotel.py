from typing import TYPE_CHECKING

from sqlalchemy import Boolean, Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base
from app.models.base import TimestampMixin

if TYPE_CHECKING:
    from app.models.location import Location


class Brand(Base):
    __tablename__ = "brands"

    slug: Mapped[str] = mapped_column(String(64), primary_key=True)
    label: Mapped[str] = mapped_column(String(128), nullable=False)

    hotels: Mapped[list["Hotel"]] = relationship(back_populates="brand")


class Hotel(Base, TimestampMixin):
    __tablename__ = "hotels"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    location_slug: Mapped[str] = mapped_column(
        ForeignKey("locations.slug", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    brand_slug: Mapped[str | None] = mapped_column(
        ForeignKey("brands.slug", ondelete="SET NULL"),
        nullable=True,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    lat: Mapped[float] = mapped_column(Float, nullable=False)
    lng: Mapped[float] = mapped_column(Float, nullable=False)
    visited: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    price_amount: Mapped[int | None] = mapped_column(Integer, nullable=True)
    price_currency: Mapped[str] = mapped_column(String(8), nullable=False, default="INR")
    deal_text: Mapped[str | None] = mapped_column(String(255), nullable=True)
    rating: Mapped[float] = mapped_column(Float, nullable=False)
    review_count: Mapped[int] = mapped_column(Integer, nullable=False)
    image_url: Mapped[str] = mapped_column(String(512), nullable=False)
    cta: Mapped[str] = mapped_column(String(16), nullable=False)
    star_class: Mapped[int | None] = mapped_column(Integer, nullable=True)
    eco_certified: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    address: Mapped[str] = mapped_column(String(512), nullable=False, default="")
    phone: Mapped[str] = mapped_column(String(32), nullable=False, default="")
    website_url: Mapped[str | None] = mapped_column(String(1024), nullable=True)
    directions_url: Mapped[str | None] = mapped_column(String(1024), nullable=True)

    location: Mapped["Location"] = relationship(back_populates="hotels")
    brand: Mapped["Brand | None"] = relationship(back_populates="hotels")
    amenities: Mapped[list["HotelAmenity"]] = relationship(
        back_populates="hotel",
        cascade="all, delete-orphan",
        order_by="HotelAmenity.id",
    )


class HotelAmenity(Base):
    __tablename__ = "hotel_amenities"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    hotel_id: Mapped[str] = mapped_column(
        ForeignKey("hotels.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    label: Mapped[str] = mapped_column(String(128), nullable=False)
    icon_key: Mapped[str] = mapped_column(String(32), nullable=False)

    hotel: Mapped["Hotel"] = relationship(back_populates="amenities")
