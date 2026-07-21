export type AmenityIconKey =
  | "hotel"
  | "breakfast"
  | "wifi"
  | "parking"
  | "restaurant"
  | "roomservice"
  | "shuttle"
  | "laundry"
  | "ac"
  | "kitchen"
  | "kids"
  | "pool"
  | "fitness"
  | "bar"
  | "hottub"
  | "spa"
  | "smokefree";

export type Amenity = {
  label: string;
  icon: AmenityIconKey;
};

export type Hotel = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  visited?: boolean;
  price?: string;
  deal?: { discount: string };
  rating: string;
  reviews: string;
  amenities: Amenity[];
  image: string;
  cta: "prices" | "details";
};

export type HotelDetail = Hotel & {
  address: string;
  phone: string;
  website_url?: string | null;
  directions_url?: string | null;
};

export type Destination = {
  name: string;
  image: string;
};

export type Location = {
  slug: string;
  name: string;
  label: string;
  lat: number;
  lng: number;
  default_zoom: number;
};

export type HotelListResponse = {
  items: Hotel[];
  total: number;
  page: number;
  limit: number;
};

export type PriceHistogramResponse = {
  buckets: number[];
  price_min: number;
  price_max: number;
};
