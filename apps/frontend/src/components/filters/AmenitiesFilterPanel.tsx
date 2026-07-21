"use client";

import { useRef } from "react";

import { AmenitiesFilterGrid } from "@/components/filters/AmenitiesFilterGrid";
import { FilterPanelHeader } from "@/components/filters/FilterPanelPrimitives";
import { useFilterPanelDismiss } from "@/components/filters/useFilterPanelDismiss";
import { useFilters } from "@/context/FiltersContext";

export function AmenitiesFilterPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    openPanel,
    setOpenPanel,
    toggleAmenity,
    clearAmenities,
    isAmenitySelected,
    selectedAmenities,
  } = useFilters();

  const isOpen = openPanel === "amenities";

  useFilterPanelDismiss(
    isOpen,
    panelRef,
    () => setOpenPanel(null),
    ["[data-filter-trigger=\"amenities\"]"],
  );

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      className="absolute left-2 top-full z-50 mt-1 flex w-[360px] max-h-[min(calc(100vh-8rem),720px)] flex-col overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)]"
      role="dialog"
      aria-label="Amenities"
    >
      <FilterPanelHeader title="Amenities" onClose={() => setOpenPanel(null)} />

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-6">
        <AmenitiesFilterGrid isSelected={isAmenitySelected} onToggle={toggleAmenity} />
      </div>

      <div className="flex shrink-0 justify-end border-t border-solid border-[var(--gt-divider)] px-6 pb-6 pt-4">
        <button
          type="button"
          disabled={selectedAmenities.size === 0}
          className="cursor-pointer font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] disabled:cursor-default disabled:opacity-40"
          onClick={clearAmenities}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
