"use client";

import { useEffect, useState } from "react";

import { HotelDetailHeader } from "@/components/hotel-detail/HotelDetailHeader";
import { HotelDetailTabs } from "@/components/hotel-detail/HotelDetailTabs";
import { HotelOverviewSummaryCard } from "@/components/hotel-detail/HotelOverviewSummaryCard";
import { useResultsMap } from "@/context/ResultsMapContext";
import { fetchHotelDetail } from "@/lib/api/travel";
import type { HotelDetail } from "@/lib/types/travel";

type HotelDetailPanelProps = {
  initialHotelDetail?: HotelDetail | null;
};

export function HotelDetailPanel({ initialHotelDetail = null }: HotelDetailPanelProps) {
  const { selectedHotelId } = useResultsMap();
  const [hotel, setHotel] = useState<HotelDetail | null>(initialHotelDetail);
  const [isLoading, setIsLoading] = useState(
    Boolean(selectedHotelId) && initialHotelDetail?.id !== selectedHotelId,
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedHotelId) {
      setHotel(null);
      setError(null);
      setIsLoading(false);
      return;
    }

    if (initialHotelDetail?.id === selectedHotelId) {
      setHotel(initialHotelDetail);
      setError(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchHotelDetail(selectedHotelId)
      .then((detail) => {
        if (!cancelled) {
          setHotel(detail);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHotel(null);
          setError("Hotel not found.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialHotelDetail, selectedHotelId]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center px-8 font-[family-name:var(--font-roboto)] text-sm text-[var(--gt-text-muted)]">
        Loading hotel details…
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="flex h-full items-center justify-center px-8 font-[family-name:var(--font-roboto)] text-sm text-[var(--gt-text-muted)]">
        {error ?? "Hotel not found."}
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-[var(--gt-bg)] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <HotelDetailHeader hotelId={hotel.id} hotelName={hotel.name} />
      <HotelDetailTabs />
      <HotelOverviewSummaryCard hotel={hotel} />
    </div>
  );
}
