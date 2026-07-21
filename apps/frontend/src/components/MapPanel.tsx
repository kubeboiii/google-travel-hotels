"use client";

import { HotelsMap } from "@/components/map/HotelsMap";
import { MapSidebar } from "@/components/map/MapSidebar";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

function MapFallback() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-[var(--gt-bg)] px-6 text-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
      <p className="font-medium text-[var(--gt-pill-text)]">Map unavailable</p>
      <p>
        Add{" "}
        <code className="rounded bg-black/[0.04] px-1 py-0.5 text-xs">NEXT_PUBLIC_MAPBOX_TOKEN</code>{" "}
        to <code className="rounded bg-black/[0.04] px-1 py-0.5 text-xs">.env.local</code> to enable
        the interactive map.
      </p>
    </div>
  );
}

type MapPanelProps = {
  /** split: shares a row with results. overlay: fills parent behind the detail sheet. */
  layout?: "split" | "overlay";
};

export function MapPanel({ layout = "split" }: MapPanelProps) {
  const isOverlay = layout === "overlay";

  return (
    <aside
      aria-label="Map"
      className={[
        "hidden min-w-0 lg:flex",
        isOverlay
          ? "absolute inset-0 h-full w-full"
          : "sticky top-16 h-[calc(100vh-4rem)] flex-1",
      ].join(" ")}
    >
      <div
        className={[
          "relative min-h-0 min-w-0 flex-1",
          isOverlay ? "" : "border-l border-solid border-[var(--gt-divider)]",
        ].join(" ")}
      >
        {MAPBOX_TOKEN ? <HotelsMap accessToken={MAPBOX_TOKEN} /> : <MapFallback />}
      </div>
      <MapSidebar />
    </aside>
  );
}
