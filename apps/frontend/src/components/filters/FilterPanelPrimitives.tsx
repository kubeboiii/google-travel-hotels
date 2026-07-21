"use client";

import type { ReactNode } from "react";

export function FilterSection({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={[
        "flex flex-col border-t border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)] pt-6 pb-6",
        className,
      ].join(" ")}
    >
      <h3 className="px-6 pb-4 font-[family-name:var(--font-google-sans)] text-base font-normal leading-6 tracking-[0.1px] text-[var(--gt-pill-text)]">
        {title}
      </h3>
      <div className="px-6">{children}</div>
    </section>
  );
}

export function FilterRadioGroup<T extends string>({
  name,
  value,
  options,
  onChange,
  ariaLabel,
}: {
  name: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
  ariaLabel: string;
}) {
  return (
    <div role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <label
            key={option.id}
            className="flex h-12 cursor-pointer items-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[rgba(0,0,0,0.87)]"
          >
            <span className="relative m-1 flex size-10 shrink-0 items-center justify-center">
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={selected}
                className="peer sr-only"
                onChange={() => onChange(option.id)}
              />
              <span
                aria-hidden
                className={[
                  "relative size-5 rounded-full border-2",
                  selected ? "border-[var(--gt-blue)]" : "border-[#5f6368]",
                ].join(" ")}
              >
                {selected ? (
                  <span className="absolute inset-[3px] rounded-full bg-[var(--gt-blue)]" />
                ) : null}
              </span>
            </span>
            <span className="pl-1">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}

export function FilterCheckbox({
  id,
  label,
  checked,
  onChange,
  expandable = false,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  expandable?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="flex h-12 cursor-pointer items-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[rgba(0,0,0,0.87)]"
    >
      <span className="relative m-1 flex size-10 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          className="peer sr-only"
          onChange={(event) => onChange(event.target.checked)}
        />
        <span
          aria-hidden
          className={[
            "flex size-[18px] items-center justify-center rounded-[2px] border-2",
            checked ? "border-[var(--gt-blue)] bg-[var(--gt-blue)]" : "border-[#5f6368] bg-transparent",
          ].join(" ")}
        >
          {checked ? (
            <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 fill-white">
              <path d="M1.73,12.91 8.1,19.28 22.79,4.59" fill="none" stroke="white" strokeWidth="3" />
            </svg>
          ) : null}
        </span>
      </span>
      <span className="min-w-0 flex-1 truncate pl-1">{label}</span>
      {expandable ? (
        <svg aria-hidden viewBox="0 0 24 24" className="mr-1 size-5 shrink-0 fill-[var(--gt-icon-muted)]">
          <path d="M7 10l5 5 5-5H7z" />
        </svg>
      ) : null}
    </label>
  );
}

export function SegmentedControl<T extends string | number | null>({
  value,
  options,
  onChange,
  ariaLabel,
}: {
  value: T;
  options: { id: T; label: string; star?: boolean }[];
  onChange: (value: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)]"
    >
      {options.map((option, index) => {
        const selected = value === option.id;
        return (
          <button
            key={String(option.id)}
            type="button"
            aria-pressed={selected}
            className={[
              "flex min-h-9 flex-1 cursor-pointer items-center justify-center px-2 py-2 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.25px]",
              selected
                ? "bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
                : "bg-[var(--gt-bg)] text-[var(--gt-pill-text)] hover:bg-black/[0.02]",
              index > 0 ? "border-l border-solid border-[var(--gt-pill-border)]" : "",
            ].join(" ")}
            onClick={() => onChange(option.id)}
          >
            {option.star ? (
              <span className="flex items-center gap-0.5">
                <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-[#fbbc04]">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
                </svg>
                {option.label.replace("★ ", "")}
              </span>
            ) : (
              option.label
            )}
          </button>
        );
      })}
    </div>
  );
}

export function FilterPanelFooter({
  resultCount,
  onClearAll,
  clearDisabled,
}: {
  resultCount: number;
  onClearAll: () => void;
  clearDisabled: boolean;
}) {
  return (
    <div className="flex min-h-12 shrink-0 items-center border-t border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)] px-4">
      <div className="min-w-0 flex-1 font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
        {resultCount} results
      </div>
      <button
        type="button"
        disabled={clearDisabled}
        className="my-2 inline-flex min-h-8 min-w-16 cursor-pointer items-center justify-center rounded-2xl px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased disabled:cursor-default disabled:text-[rgba(60,64,67,0.38)]"
        onClick={onClearAll}
      >
        Clear all
      </button>
    </div>
  );
}

export function FilterPanelHeader({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) {
  return (
    <div className="grid min-h-[52px] shrink-0 grid-cols-[48px_1fr_48px] items-center border-b border-solid border-[var(--gt-divider)]">
      <div aria-hidden />
      <h2 className="text-center font-[family-name:var(--font-google-sans)] text-base font-normal leading-6 tracking-[0.1px] text-[var(--gt-pill-text)]">
        {title}
      </h2>
      <ClosePanelButton onClick={onClose} className="justify-self-end" />
    </div>
  );
}

export function ClosePanelButton({
  onClick,
  className = "",
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label="Close filters"
      className={[
        "flex size-12 cursor-pointer items-center justify-center rounded-full text-[var(--gt-icon-muted)] hover:bg-black/[0.04]",
        className,
      ].join(" ")}
      onClick={onClick}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-current">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
      </svg>
    </button>
  );
}
