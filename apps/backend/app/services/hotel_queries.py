from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.hotel import Hotel
from app.schemas.hotel import AmenityOut, HotelDetailOut, HotelOut, PriceHistogramOut
from app.services.hotel_filters import (
    PRICE_MAX,
    PRICE_MIN,
    HotelSearchParams,
    hotel_matches_filters,
    sort_hotels,
)


def format_price(amount: int | None, currency: str = "INR") -> str | None:
    if amount is None:
        return None
    if currency == "INR":
        return f"₹{amount:,}"
    return f"{amount:,} {currency}"


def format_reviews(count: int) -> str:
    if count >= 1000:
        value = count / 1000
        if value.is_integer():
            return f"({int(value)}K)"
        return f"({value:.1f}K)"
    return f"({count:,})"


def format_rating(rating: float) -> str:
    if float(int(rating)) == rating:
        return str(int(rating))
    return f"{rating:.1f}"


def hotel_to_schema(hotel: Hotel) -> HotelOut:
    deal = {"discount": hotel.deal_text} if hotel.deal_text else None
    return HotelOut(
        id=hotel.id,
        name=hotel.name,
        lat=hotel.lat,
        lng=hotel.lng,
        visited=hotel.visited,
        price=format_price(hotel.price_amount, hotel.price_currency),
        deal=deal,
        rating=format_rating(hotel.rating),
        reviews=format_reviews(hotel.review_count),
        amenities=[
            AmenityOut(label=amenity.label, icon=amenity.icon_key)
            for amenity in hotel.amenities
        ],
        image=hotel.image_url,
        cta=hotel.cta,
    )


def hotel_to_detail_schema(hotel: Hotel) -> HotelDetailOut:
    base = hotel_to_schema(hotel)
    return HotelDetailOut(
        **base.model_dump(),
        address=hotel.address,
        phone=hotel.phone,
        website_url=hotel.website_url,
        directions_url=hotel.directions_url,
    )


def get_hotel_by_id(db: Session, hotel_id: str) -> HotelDetailOut | None:
    stmt = (
        select(Hotel)
        .where(Hotel.id == hotel_id)
        .options(selectinload(Hotel.amenities))
    )
    hotel = db.scalars(stmt).first()
    if hotel is None:
        return None
    return hotel_to_detail_schema(hotel)


def load_hotels_for_location(db: Session, location_slug: str) -> list[Hotel]:
    stmt = (
        select(Hotel)
        .where(Hotel.location_slug == location_slug)
        .options(selectinload(Hotel.amenities))
        .order_by(Hotel.sort_order)
    )
    return list(db.scalars(stmt).all())


def search_hotels(db: Session, params: HotelSearchParams) -> tuple[list[HotelOut], int]:
    hotels = load_hotels_for_location(db, params.location)
    filtered = [hotel for hotel in hotels if hotel_matches_filters(hotel, params)]
    sorted_hotels = sort_hotels(filtered, params.sort_by)

    total = len(sorted_hotels)
    start = max(0, (params.page - 1) * params.limit)
    end = start + params.limit
    page_items = sorted_hotels[start:end]

    return [hotel_to_schema(hotel) for hotel in page_items], total


def build_price_histogram(
    db: Session,
    location_slug: str,
    buckets: int = 24,
) -> PriceHistogramOut:
    hotels = load_hotels_for_location(db, location_slug)
    prices = [hotel.price_amount for hotel in hotels if hotel.price_amount is not None]

    if not prices:
        return PriceHistogramOut(buckets=[0] * buckets, price_min=PRICE_MIN, price_max=PRICE_MAX)

    max_price = max(max(prices), PRICE_MAX)
    histogram = [0] * buckets

    for price in prices:
        index = min(buckets - 1, int((price / max_price) * buckets))
        histogram[index] += 1

    return PriceHistogramOut(buckets=histogram, price_min=PRICE_MIN, price_max=PRICE_MAX)
