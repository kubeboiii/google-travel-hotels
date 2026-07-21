"use client";

import { useState } from "react";

export function TrackPrices() {
  const [tracking, setTracking] = useState(false);

  return (
    <div className="flex h-9 items-center gap-1 px-3 pb-1 font-[family-name:var(--font-google-sans)] text-sm leading-5 tracking-[0.2px]">
      <div className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--gt-blue-dark)]">
        <TrendIcon />
      </div>

      <a
        href="https://www.google.com/travel/subscriptions/list/hotels"
        aria-label="Track prices"
        className="ml-1 cursor-pointer text-sm font-medium leading-5 tracking-[0.25px] text-[var(--gt-blue-dark)] hover:underline"
      >
        Track prices
      </a>

      <button
        type="button"
        aria-label="More info"
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[var(--gt-icon-muted)] hover:bg-black/[0.06]"
      >
        <InfoIcon />
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={tracking}
        aria-label="Toggle tracking"
        onClick={() => setTracking((v) => !v)}
        className="relative ml-1 inline-flex h-8 w-9 shrink-0 cursor-pointer items-center"
      >
        <span
          className={[
            "absolute top-1/2 left-0 h-3.5 w-9 -translate-y-1/2 rounded-[7px] transition-colors",
            tracking ? "bg-[var(--gt-blue)]" : "bg-[#bdc1c6]",
          ].join(" ")}
        />
        <span
          className={[
            "absolute top-1/2 z-[1] flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] transition-transform",
            tracking ? "translate-x-[16px]" : "translate-x-0",
          ].join(" ")}
        >
          {tracking ? <CheckThumbIcon /> : null}
        </span>
      </button>
    </div>
  );
}

function TrendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-white">
      <path d="M23 8c0 1.1-.9 2-2 2a1.7 1.7 0 0 1-.51-.07l-3.56 3.55c.05.16.07.34.07.52 0 1.1-.9 2-2 2s-2-.9-2-2c0-.18.02-.36.07-.52l-2.55-2.55c-.16.05-.34.07-.52.07s-.36-.02-.52-.07l-4.55 4.56c.05.16.07.33.07.51 0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2c.18 0 .35.02.51.07l4.56-4.55C8.02 9.36 8 9.18 8 9c0-1.1.9-2 2-2s2 .9 2 2c0 .18-.02.36-.07.52l2.55 2.55c.16-.05.34-.07.52-.07s.36.02.52.07l3.55-3.56A1.7 1.7 0 0 1 19 8c0-1.1.9-2 2-2s2 .9 2 2z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-icon-muted)]">
      <path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z" />
    </svg>
  );
}

function CheckThumbIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden className="fill-[var(--gt-blue)]">
      <path d="M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z" />
    </svg>
  );
}
