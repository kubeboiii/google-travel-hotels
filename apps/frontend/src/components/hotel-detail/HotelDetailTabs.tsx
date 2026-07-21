"use client";

import { useState } from "react";

const TABS = ["Overview", "Prices", "Reviews", "Photos", "About"] as const;

export type HotelDetailTab = (typeof TABS)[number];

export function HotelDetailTabs() {
  const [activeTab, setActiveTab] = useState<HotelDetailTab>("Overview");

  return (
    <div className="flex overflow-x-auto overflow-y-hidden border-b border-solid border-black/10 px-8 pt-2 font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {TABS.map((tab, index) => {
        const isActive = tab === activeTab;

        return (
          <button
            key={tab}
            type="button"
            aria-label={tab}
            aria-current={isActive ? "page" : undefined}
            onClick={() => setActiveTab(tab)}
            className={[
              "relative shrink-0 cursor-pointer select-none border-0 bg-transparent px-0 pb-2 pt-[7px] font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.25px] antialiased",
              index < TABS.length - 1 ? "mr-6" : "",
            ].join(" ")}
          >
            <span className={isActive ? "text-[var(--gt-blue)]" : "text-[var(--gt-pill-text)]"}>
              {tab}
            </span>
            {isActive ? (
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] w-full rounded-t-[3px] bg-[var(--gt-blue)]"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
