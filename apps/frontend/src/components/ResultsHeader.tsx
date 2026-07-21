"use client";

import { useFilters } from "@/context/FiltersContext";

type ResultsHeaderProps = {
  resultCount: number;
};

export function ResultsHeader({ resultCount }: ResultsHeaderProps) {
  const { location } = useFilters();

  return (
    <h1 className="mx-2 mt-[10px] mb-[6px] flex items-center justify-between font-[family-name:var(--font-roboto)]">
      <span className="font-[family-name:var(--font-google-sans)] text-base font-medium leading-6 tracking-[0.1px] text-[var(--gt-pill-text)]">
        {location.label}
        {"\u00a0·\u00a0"}
        {resultCount} result{resultCount === 1 ? "" : "s"}
      </span>
      <button
        type="button"
        aria-label="Learn more about these results"
        className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--gt-icon-muted)] hover:bg-black/[0.04]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-icon-muted)]">
          <path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z" />
        </svg>
      </button>
    </h1>
  );
}
