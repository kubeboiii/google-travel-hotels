"use client";

import { useResultsMap } from "@/context/ResultsMapContext";

type HotelDetailHeaderProps = {
  hotelId: string;
  hotelName: string;
};

export function HotelDetailHeader({ hotelId, hotelName }: HotelDetailHeaderProps) {
  const { setSelectedHotelId } = useResultsMap();

  return (
    <div className="flex items-start justify-between gap-4 px-8 pb-0 pt-4">
      <h1 className="min-h-[34px] pt-0.5 font-[family-name:var(--font-google-sans)] text-2xl font-medium leading-8 text-[var(--gt-pill-text)]">
        {hotelName}
      </h1>

      <div className="flex shrink-0 items-center">
        <a
          href={`/?hotel=${encodeURIComponent(hotelId)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open in new tab"
          className="relative ml-1 mr-2 inline-flex size-8 cursor-default select-none items-center justify-center rounded-full border border-solid border-[var(--gt-pill-border)] py-[3px] text-[var(--gt-blue)] no-underline"
        >
          <OpenInNewIcon />
        </a>

        <button
          type="button"
          aria-label="Close"
          onClick={() => setSelectedHotelId(null)}
          className="inline-flex h-8 cursor-pointer select-none items-center gap-1 rounded-full border border-solid border-[var(--gt-pill-border)] py-[3px] pl-2.5 pr-3.5 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <CloseIcon />
          <span>Close</span>
        </button>
      </div>
    </div>
  );
}

function OpenInNewIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
    </svg>
  );
}
