import { Suspense } from "react";

import { Navbar } from "@/components/Navbar";
import { ResultsPageShell } from "@/components/ResultsPageShell";
import {
  DEFAULT_LOCATION,
  fetchDestinations,
  fetchHotelDetail,
  fetchHotels,
  fetchLocation,
  fetchPriceHistogram,
} from "@/lib/api/travel";
import { DEFAULT_FILTERS_STATE } from "@/lib/filters/types";
import type { HotelDetail } from "@/lib/types/travel";

type HomeProps = {
  searchParams: Promise<{ hotel?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const fetchOptions = { next: { revalidate: 60 } } as const;

  const [location, destinations, hotels, priceHistogram] = await Promise.all([
    fetchLocation(DEFAULT_LOCATION, fetchOptions),
    fetchDestinations(DEFAULT_LOCATION, fetchOptions),
    fetchHotels(DEFAULT_FILTERS_STATE, DEFAULT_LOCATION, 1, 50, fetchOptions),
    fetchPriceHistogram(DEFAULT_LOCATION, fetchOptions),
  ]);

  let initialHotelDetail: HotelDetail | null = null;
  if (params.hotel) {
    try {
      initialHotelDetail = await fetchHotelDetail(params.hotel, fetchOptions);
    } catch {
      initialHotelDetail = null;
    }
  }

  return (
    <div className="min-h-screen bg-[var(--gt-bg)]">
      <Navbar />
      <ResultsPageShell
        location={location}
        destinations={destinations}
        initialHotels={hotels.items}
        initialTotal={hotels.total}
        priceHistogram={priceHistogram.buckets}
        initialHotelDetail={initialHotelDetail}
      />
    </div>
  );
}
