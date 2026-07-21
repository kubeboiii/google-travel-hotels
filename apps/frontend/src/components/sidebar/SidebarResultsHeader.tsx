"use client";

import { useFilters } from "@/context/FiltersContext";

type SidebarResultsHeaderProps = {
  resultCount: number;
};

export function SidebarResultsHeader({ resultCount }: SidebarResultsHeaderProps) {
  const { location } = useFilters();

  return (
    <div className="flex items-center pl-4">
      <span className="shrink-0" aria-hidden>
        <BedIcon />
      </span>
      <h1 className="my-3 ml-3 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-6 tracking-[0.25px] text-[var(--gt-pill-text)]">
        {location.label}
        {"\u00a0·\u00a0"}
        {resultCount} result{resultCount === 1 ? "" : "s"}
      </h1>
    </div>
  );
}

function BedIcon() {
  return (
    <svg
      enableBackground="new 0 0 24 24"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue-dark)]"
    >
      <rect fill="none" height="24" width="24" />
      <path d="M7 14c1.66 0 3-1.34 3-3S8.66 8 7 8s-3 1.34-3 3 1.34 3 3 3zm12-7h-8v8H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
  );
}
