import re
from dataclasses import dataclass

from app.models.hotel import Hotel

PRICE_MIN = 0
PRICE_MAX = 20_000

AMENITY_MATCHERS: dict[str, re.Pattern[str]] = {
    "wifi": re.compile(r"wi-fi|wifi", re.I),
    "breakfast": re.compile(r"breakfast", re.I),
    "restaurant": re.compile(r"restaurant", re.I),
    "bar": re.compile(r"^bar$", re.I),
    "kid-friendly": re.compile(r"kid-friendly", re.I),
    "pet-friendly": re.compile(r"pet-friendly", re.I),
    "free-parking": re.compile(r"free parking", re.I),
    "parking": re.compile(r"^parking$", re.I),
    "ev-charger": re.compile(r"ev charger", re.I),
    "room-service": re.compile(r"room service", re.I),
    "fitness": re.compile(r"fitness center", re.I),
    "spa": re.compile(r"^spa$", re.I),
    "pool": re.compile(r"^pool$|outdoor pool|indoor pool", re.I),
    "indoor-pool": re.compile(r"indoor pool", re.I),
    "outdoor-pool": re.compile(r"outdoor pool", re.I),
    "air-conditioned": re.compile(r"air conditioning|air-conditioned", re.I),
    "wheelchair": re.compile(r"wheelchair accessible", re.I),
    "beach-access": re.compile(r"beach access", re.I),
    "all-inclusive": re.compile(r"all-inclusive", re.I),
}


def amenity_labels(hotel: Hotel) -> list[str]:
    return [amenity.label for amenity in hotel.amenities]


def label_matches(labels: list[str], pattern: re.Pattern[str]) -> bool:
    return any(pattern.search(label) for label in labels)


def hotel_matches_amenities(hotel: Hotel, selected: set[str]) -> bool:
    if not selected:
        return True
    labels = amenity_labels(hotel)
    for amenity_id in selected:
        pattern = AMENITY_MATCHERS.get(amenity_id)
        if pattern is None:
            continue
        if amenity_id == "parking":
            has_parking = label_matches(labels, pattern) or label_matches(
                labels, re.compile(r"parking", re.I)
            )
            has_free = label_matches(labels, AMENITY_MATCHERS["free-parking"])
            if not (has_parking and not has_free):
                return False
            continue
        if not label_matches(labels, pattern):
            return False
    return True


def hotel_matches_brand(hotel: Hotel, brand: str) -> bool:
    name = hotel.name.lower()
    if brand == "fabhotels":
        return "fab" in name
    if brand == "lemon-tree":
        return "lemon tree" in name
    if brand == "oyo":
        return "oyo" in name
    if brand == "park-hotels":
        return "park" in name
    if brand == "treebo":
        return "treebo" in name or "oyster inn" in name
    return False


def hotel_matches_property_type(hotel: Hotel, property_type: str) -> bool:
    name = hotel.name.lower()
    labels = amenity_labels(hotel)
    if property_type == "spa-hotels":
        return label_matches(labels, AMENITY_MATCHERS["spa"])
    if property_type == "bed-and-breakfasts":
        return "breakfast" in name or "b&b" in name
    if property_type == "resorts":
        return "resort" in name
    if property_type == "beach-hotels":
        return any("beach" in label.lower() for label in labels)
    if property_type == "other":
        return hotel.star_class is None
    return False


@dataclass
class HotelSearchParams:
    location: str = "electronic-city"
    accommodation_type: str = "hotels"
    price_min: int = PRICE_MIN
    price_max: int = PRICE_MAX
    property_types: set[str] | None = None
    offers: set[str] | None = None
    guest_rating_min: float | None = None
    hotel_classes: set[int] | None = None
    amenities: set[str] | None = None
    eco_certified: bool = False
    brands: set[str] | None = None
    sort_by: str = "relevance"
    page: int = 1
    limit: int = 50


def hotel_matches_filters(hotel: Hotel, params: HotelSearchParams) -> bool:
    if params.accommodation_type == "vacation-rentals":
        return False

    price_active = params.price_min > PRICE_MIN or params.price_max < PRICE_MAX
    if price_active:
        if hotel.price_amount is None:
            return False
        if hotel.price_amount < params.price_min or hotel.price_amount > params.price_max:
            return False

    if params.property_types:
        if not any(
            hotel_matches_property_type(hotel, property_type)
            for property_type in params.property_types
        ):
            return False

    if params.offers:
        if "special-offers" in params.offers and not hotel.deal_text:
            return False
        if "free-cancellation" in params.offers:
            labels = amenity_labels(hotel)
            if not any(re.search(r"free cancellation", label, re.I) for label in labels):
                return False

    if params.guest_rating_min is not None and hotel.rating < params.guest_rating_min:
        return False

    if params.hotel_classes:
        if hotel.star_class is None or hotel.star_class not in params.hotel_classes:
            return False

    if not hotel_matches_amenities(hotel, params.amenities or set()):
        return False

    if params.eco_certified and not hotel.eco_certified:
        return False

    if params.brands:
        if not any(hotel_matches_brand(hotel, brand) for brand in params.brands):
            return False

    return True


def sort_hotels(hotels: list[Hotel], sort_by: str) -> list[Hotel]:
    if sort_by == "lowest-price":
        return sorted(
            hotels,
            key=lambda hotel: (
                hotel.price_amount is None,
                hotel.price_amount if hotel.price_amount is not None else 0,
            ),
        )
    if sort_by == "highest-rating":
        return sorted(hotels, key=lambda hotel: hotel.rating, reverse=True)
    if sort_by == "most-reviewed":
        return sorted(hotels, key=lambda hotel: hotel.review_count, reverse=True)
    return sorted(hotels, key=lambda hotel: hotel.sort_order)
