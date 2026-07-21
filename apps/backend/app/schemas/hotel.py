from pydantic import BaseModel


class AmenityOut(BaseModel):
    label: str
    icon: str


class HotelOut(BaseModel):
    id: str
    name: str
    lat: float
    lng: float
    visited: bool = False
    price: str | None = None
    deal: dict[str, str] | None = None
    rating: str
    reviews: str
    amenities: list[AmenityOut]
    image: str
    cta: str

    model_config = {"populate_by_name": True}


class HotelListOut(BaseModel):
    items: list[HotelOut]
    total: int
    page: int
    limit: int


class HotelDetailOut(HotelOut):
    address: str
    phone: str
    website_url: str | None = None
    directions_url: str | None = None


class PriceHistogramOut(BaseModel):
    buckets: list[int]
    price_min: int
    price_max: int
