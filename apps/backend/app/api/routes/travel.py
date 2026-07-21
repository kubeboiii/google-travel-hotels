from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.destination import Destination
from app.models.location import Location
from app.schemas.hotel import HotelDetailOut, HotelListOut, PriceHistogramOut
from app.schemas.location import DestinationOut, LocationOut
from app.services.hotel_filters import PRICE_MAX, PRICE_MIN, HotelSearchParams
from app.services.hotel_queries import build_price_histogram, get_hotel_by_id, search_hotels

router = APIRouter()


@router.get("/locations/{slug}", response_model=LocationOut)
def get_location(slug: str, db: Session = Depends(get_db)) -> Location:
    location = db.get(Location, slug)
    if location is None:
        raise HTTPException(status_code=404, detail="Location not found")
    return location


@router.get("/destinations", response_model=list[DestinationOut])
def list_destinations(
    location: str = Query(default="electronic-city"),
    db: Session = Depends(get_db),
) -> list[DestinationOut]:
    stmt = (
        select(Destination)
        .where(Destination.location_slug == location)
        .order_by(Destination.sort_order)
    )
    destinations = db.scalars(stmt).all()
    return [
        DestinationOut(name=destination.name, image=destination.image_url)
        for destination in destinations
    ]


@router.get("/hotels", response_model=HotelListOut)
def list_hotels(
    location: str = Query(default="electronic-city"),
    accommodation_type: str = Query(default="hotels"),
    price_min: int = Query(default=PRICE_MIN, ge=0),
    price_max: int = Query(default=PRICE_MAX, ge=0),
    property_types: list[str] = Query(default=[]),
    offers: list[str] = Query(default=[]),
    guest_rating_min: float | None = Query(default=None),
    hotel_classes: list[int] = Query(default=[]),
    amenities: list[str] = Query(default=[]),
    eco_certified: bool = Query(default=False),
    brands: list[str] = Query(default=[]),
    sort_by: str = Query(default="relevance"),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=50, ge=1, le=100),
    db: Session = Depends(get_db),
) -> HotelListOut:
    params = HotelSearchParams(
        location=location,
        accommodation_type=accommodation_type,
        price_min=price_min,
        price_max=price_max,
        property_types=set(property_types),
        offers=set(offers),
        guest_rating_min=guest_rating_min,
        hotel_classes=set(hotel_classes),
        amenities=set(amenities),
        eco_certified=eco_certified,
        brands=set(brands),
        sort_by=sort_by,
        page=page,
        limit=limit,
    )
    items, total = search_hotels(db, params)
    return HotelListOut(items=items, total=total, page=page, limit=limit)


@router.get("/hotels/price-histogram", response_model=PriceHistogramOut)
def get_price_histogram(
    location: str = Query(default="electronic-city"),
    buckets: int = Query(default=24, ge=4, le=48),
    db: Session = Depends(get_db),
) -> PriceHistogramOut:
    return build_price_histogram(db, location, buckets=buckets)


@router.get("/hotels/{hotel_id}", response_model=HotelDetailOut)
def get_hotel(hotel_id: str, db: Session = Depends(get_db)) -> HotelDetailOut:
    hotel = get_hotel_by_id(db, hotel_id)
    if hotel is None:
        raise HTTPException(status_code=404, detail="Hotel not found")
    return hotel
