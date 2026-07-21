"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

import { AmenitiesFilterPanel } from "@/components/filters/AmenitiesFilterPanel";
import { AllFiltersPanel } from "@/components/filters/AllFiltersPanel";
import { IndividualFilterPanel } from "@/components/filters/IndividualFilterPanel";
import { HotelResults } from "@/components/HotelResults";
import { SearchFilters } from "@/components/SearchFilters";
import { HotelDetailPanel } from "@/components/hotel-detail/HotelDetailPanel";
import { HotelSidebarList } from "@/components/sidebar/HotelSidebarList";
import { SiteFooter } from "@/components/SiteFooter";
import { SuggestedDestinations } from "@/components/SuggestedDestinations";
import { FiltersProvider } from "@/context/FiltersContext";
import { ResultsMapProvider, useResultsMap } from "@/context/ResultsMapContext";
import type { Destination, Hotel, HotelDetail, Location } from "@/lib/types/travel";

const MapPanel = dynamic(
  () => import("@/components/MapPanel").then((module) => module.MapPanel),
  {
    ssr: false,
    loading: () => (
      <aside
        aria-label="Map loading"
        className="sticky top-16 hidden h-[calc(100vh-4rem)] min-w-0 flex-1 lg:flex"
      >
        <div className="min-w-0 flex-1 border-l border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)]" />
        <div className="w-14 shrink-0 border-l border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)]" />
      </aside>
    ),
  },
);

type ResultsPageShellProps = {
  location: Location;
  destinations: Destination[];
  initialHotels: Hotel[];
  initialTotal: number;
  priceHistogram: number[];
  initialHotelDetail?: HotelDetail | null;
};

function ResultsLayout({ initialHotelDetail }: { initialHotelDetail?: HotelDetail | null }) {
  const { selectedHotelId } = useResultsMap();

  if (selectedHotelId) {
    return (
      <div className="flex w-full">
        <HotelSidebarList />
        <div className="relative hidden h-[calc(100vh-4rem)] min-w-0 flex-1 lg:block">
          <MapPanel layout="overlay" />
          <div className="absolute left-0 top-0 z-10 h-full w-[800px] max-w-full overflow-hidden bg-[var(--gt-bg)] shadow-[4px_0_16px_rgba(60,64,67,0.15)]">
            <HotelDetailPanel initialHotelDetail={initialHotelDetail} />
          </div>
        </div>
        <div className="min-w-0 flex-1 lg:hidden">
          <HotelDetailPanel initialHotelDetail={initialHotelDetail} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full">
      <main id="main" className="w-full shrink-0 px-2 lg:w-[912px] lg:max-w-[912px]">
        <SearchFilters />
        <SuggestedDestinations />
        <HotelResults />
        <SiteFooter />
      </main>
      <MapPanel />
    </div>
  );
}

function FilterPanels() {
  return (
    <>
      <AmenitiesFilterPanel />
      <AllFiltersPanel />
      <IndividualFilterPanel />
    </>
  );
}

export function ResultsPageShell({
  location,
  destinations,
  initialHotels,
  initialTotal,
  priceHistogram,
  initialHotelDetail = null,
}: ResultsPageShellProps) {
  return (
    <FiltersProvider
      location={location}
      destinations={destinations}
      initialHotels={initialHotels}
      initialTotal={initialTotal}
      priceHistogram={priceHistogram}
    >
      <Suspense fallback={null}>
        <ResultsMapProvider>
          <FilterPanels />
          <ResultsLayout initialHotelDetail={initialHotelDetail} />
        </ResultsMapProvider>
      </Suspense>
    </FiltersProvider>
  );
}
