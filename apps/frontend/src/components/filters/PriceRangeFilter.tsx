"use client";

import { useCallback, useRef } from "react";

import { useFilters } from "@/context/FiltersContext";
import { PRICE_MAX, PRICE_MIN } from "@/lib/filters/types";

type PriceRangeFilterProps = {
  min: number;
  max: number;
  onChange: (min: number, max: number) => void;
};

function formatPriceLabel(value: number): string {
  if (value >= PRICE_MAX) return "₹10,000+";
  return `₹${value.toLocaleString("en-IN")}`;
}

export function PriceRangeFilter({ min, max, onChange }: PriceRangeFilterProps) {
  const { priceHistogram } = useFilters();
  const trackRef = useRef<HTMLDivElement>(null);
  const histogram = priceHistogram;

  const maxBar = Math.max(...histogram, 1);

  const minPercent = ((min - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const maxPercent = ((max - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  const updateFromPointer = useCallback(
    (clientX: number, handle: "min" | "max") => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const value = Math.round(ratio * (PRICE_MAX - PRICE_MIN) + PRICE_MIN);

      if (handle === "min") {
        onChange(Math.min(value, max), max);
      } else {
        onChange(min, Math.max(value, min));
      }
    },
    [max, min, onChange],
  );

  return (
    <div className="px-0">
      <div className="relative mx-0 mb-1 px-0">
        <div className="mx-6 flex h-7 items-end gap-px">
          {histogram.map((count, index) => {
            const height = Math.max(2, Math.round((count / maxBar) * 27));
            return (
              <div
                key={index}
                className="flex-1 rounded-t-[3px] bg-[#dadce0]"
                style={{ height }}
              />
            );
          })}
        </div>
      </div>

      <div className="relative mx-6 h-12" ref={trackRef}>
        <div className="absolute left-0 right-0 top-6 h-1 rounded-full bg-[#d2e3fc]">
          <div
            className="absolute h-1 rounded-full bg-[var(--gt-blue)]"
            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
          />
        </div>

        <Handle
          label={formatPriceLabel(min)}
          percent={minPercent}
          onPointerDown={(event) => {
            event.preventDefault();
            const move = (moveEvent: PointerEvent) => updateFromPointer(moveEvent.clientX, "min");
            const up = () => {
              window.removeEventListener("pointermove", move);
              window.removeEventListener("pointerup", up);
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", up);
          }}
        />
        <Handle
          label={formatPriceLabel(max)}
          percent={maxPercent}
          onPointerDown={(event) => {
            event.preventDefault();
            const move = (moveEvent: PointerEvent) => updateFromPointer(moveEvent.clientX, "max");
            const up = () => {
              window.removeEventListener("pointermove", move);
              window.removeEventListener("pointerup", up);
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", up);
          }}
        />
      </div>
    </div>
  );
}

function Handle({
  label,
  percent,
  onPointerDown,
}: {
  label: string;
  percent: number;
  onPointerDown: (event: React.PointerEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div
      className="absolute top-0 flex size-12 -translate-x-1/2 items-center justify-center"
      style={{ left: `${percent}%` }}
    >
      <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2">
        <span className="inline-flex rounded-2xl bg-[var(--gt-blue)] px-2 py-0.5 font-[family-name:var(--font-roboto)] text-xs font-medium tabular-nums leading-[22px] tracking-[0.09px] text-white">
          {label}
        </span>
      </div>
      <button
        type="button"
        aria-label={label}
        className="size-5 cursor-pointer rounded-full border-[10px] border-solid border-[var(--gt-blue)] bg-[var(--gt-blue)] shadow-[0_2px_1px_-1px_rgba(0,0,0,0.2),0_1px_1px_0_rgba(0,0,0,0.14),0_1px_3px_0_rgba(0,0,0,0.12)]"
        onPointerDown={onPointerDown}
      />
    </div>
  );
}
