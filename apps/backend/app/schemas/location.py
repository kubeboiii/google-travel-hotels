from pydantic import BaseModel


class DestinationOut(BaseModel):
    name: str
    image: str


class LocationOut(BaseModel):
    slug: str
    name: str
    label: str
    lat: float
    lng: float
    default_zoom: int

    model_config = {"from_attributes": True}
