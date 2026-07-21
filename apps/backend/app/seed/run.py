from sqlalchemy.orm import Session

from app.models.destination import Destination
from app.models.hotel import Brand, Hotel, HotelAmenity
from app.models.location import Location
from app.seed.data import BRANDS, DESTINATIONS, HOTELS, LOCATION


def seed_database(db: Session) -> None:
    db.query(HotelAmenity).delete()
    db.query(Hotel).delete()
    db.query(Destination).delete()
    db.query(Brand).delete()
    db.query(Location).delete()
    db.commit()

    location = Location(**LOCATION)
    db.add(location)

    for brand_data in BRANDS:
        db.add(Brand(**brand_data))

    for index, destination_data in enumerate(DESTINATIONS):
        db.add(
            Destination(
                location_slug=LOCATION["slug"],
                name=destination_data["name"],
                image_url=destination_data["image_url"],
                sort_order=index,
            )
        )

    for index, hotel_data in enumerate(HOTELS):
        amenities = hotel_data["amenities"]
        hotel = Hotel(
            location_slug=LOCATION["slug"],
            sort_order=index,
            id=hotel_data["id"],
            name=hotel_data["name"],
            lat=hotel_data["lat"],
            lng=hotel_data["lng"],
            visited=hotel_data["visited"],
            price_amount=hotel_data["price_amount"],
            deal_text=hotel_data["deal_text"],
            rating=hotel_data["rating"],
            review_count=hotel_data["review_count"],
            cta=hotel_data["cta"],
            image_url=hotel_data["image_url"],
            star_class=hotel_data["star_class"],
            brand_slug=hotel_data["brand_slug"],
            address=hotel_data["address"],
            phone=hotel_data["phone"],
            website_url=hotel_data.get("website_url"),
            directions_url=hotel_data.get("directions_url"),
        )
        db.add(hotel)
        db.flush()
        for label, icon_key in amenities:
            db.add(
                HotelAmenity(
                    hotel_id=hotel.id,
                    label=label,
                    icon_key=icon_key,
                )
            )

    db.commit()
