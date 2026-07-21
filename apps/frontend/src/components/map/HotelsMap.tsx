"use client";

import "mapbox-gl/dist/mapbox-gl.css";

import { useMemo } from "react";
import Map from "react-map-gl/mapbox";

import { PriceMarker } from "@/components/map/PriceMarker";
import { useFilters } from "@/context/FiltersContext";

const MAP_STYLE = "mapbox://styles/mapbox/streets-v12";

function getHotelBounds(hotels: { lat: number; lng: number }[]): [[number, number], [number, number]] | null {
  if (hotels.length === 0) return null;

  let minLat = Infinity;
  let maxLat = -Infinity;
  let minLng = Infinity;
  let maxLng = -Infinity;

  for (const hotel of hotels) {
    minLat = Math.min(minLat, hotel.lat);
    maxLat = Math.max(maxLat, hotel.lat);
    minLng = Math.min(minLng, hotel.lng);
    maxLng = Math.max(maxLng, hotel.lng);
  }

  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

type HotelsMapProps = {
  accessToken: string;
};

export function HotelsMap({ accessToken }: HotelsMapProps) {
  const { filteredHotels, location } = useFilters();
  const pricedHotels = useMemo(
    () => filteredHotels.filter((hotel) => hotel.price),
    [filteredHotels],
  );
  const bounds = getHotelBounds(pricedHotels);

  return (
    <Map
      key={pricedHotels.map((hotel) => hotel.id).join(",") || "empty"}
      mapboxAccessToken={accessToken}
      mapStyle={MAP_STYLE}
      initialViewState={{
        longitude: location.lng,
        latitude: location.lat,
        zoom: location.default_zoom,
        ...(bounds ? { bounds, fitBoundsOptions: { padding: 48 } } : {}),
      }}
      style={{ width: "100%", height: "100%" }}
      attributionControl
      reuseMaps
    >
      {pricedHotels.map((hotel) => (
        <PriceMarker key={hotel.id} hotel={hotel} />
      ))}
    </Map>
  );
}
