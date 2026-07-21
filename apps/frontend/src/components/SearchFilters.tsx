import { FilterChips } from "@/components/FilterChips";
import { SearchBar } from "@/components/SearchBar";
import { TrackPrices } from "@/components/TrackPrices";

export function SearchFilters() {
  return (
    <section
      aria-label="Filters"
      className="relative w-full overflow-visible border-b border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)] pb-1"
    >
      <SearchBar />
      <FilterChips />
      <TrackPrices />
    </section>
  );
}
