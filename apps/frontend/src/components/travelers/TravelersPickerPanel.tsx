"use client";

import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { useFilterPanelDismiss } from "@/components/filters/useFilterPanelDismiss";

const PANEL_WIDTH = 240;
const MAX_TRAVELERS = 9;
const MIN_ADULTS = 1;
const MIN_CHILDREN = 0;

export type TravelersSelection = {
  adults: number;
  children: number;
};

type TravelersPickerPanelProps = {
  adults: number;
  children: number;
  anchorRect: DOMRect;
  onApply: (selection: TravelersSelection) => void;
  onClose: () => void;
};

export function TravelersPickerPanel({
  adults,
  children,
  anchorRect,
  onApply,
  onClose,
}: TravelersPickerPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [draftAdults, setDraftAdults] = useState(adults);
  const [draftChildren, setDraftChildren] = useState(children);

  useFilterPanelDismiss(true, panelRef, onClose, ["[data-travelers-trigger]"]);

  const handleCancel = () => {
    onClose();
  };

  const handleDone = () => {
    onApply({ adults: draftAdults, children: draftChildren });
    onClose();
  };

  const panelLeft = Math.max(
    8,
    Math.min(anchorRect.right - PANEL_WIDTH, window.innerWidth - PANEL_WIDTH - 8),
  );
  const panelTop = anchorRect.bottom + 4;

  const panel = (
    <div
      ref={panelRef}
      className="fixed z-[100] min-w-[240px] overflow-hidden rounded-lg bg-[var(--gt-bg)] font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)] shadow-[0_1px_3px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)]"
      style={{
        top: panelTop,
        left: panelLeft,
        width: PANEL_WIDTH,
      }}
      role="dialog"
      aria-label="Number of travelers"
    >
      <div className="p-4">
        <TravelerRow
          label="Adults"
          value={draftAdults}
          min={MIN_ADULTS}
          max={MAX_TRAVELERS - draftChildren}
          decrementLabel="Remove adult"
          incrementLabel="Add adult"
          onChange={setDraftAdults}
        />
        <TravelerRow
          label="Children"
          value={draftChildren}
          min={MIN_CHILDREN}
          max={MAX_TRAVELERS - draftAdults}
          decrementLabel="Remove child"
          incrementLabel="Add child"
          onChange={setDraftChildren}
        />

        <div className="mt-0 flex justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="my-[-8px] mr-2 min-h-8 cursor-pointer rounded-2xl px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] hover:bg-[var(--gt-pill-active-bg)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDone}
            className="my-[-8px] min-h-8 cursor-pointer rounded-2xl px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] hover:bg-[var(--gt-pill-active-bg)]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(panel, document.body);
}

type TravelerRowProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  decrementLabel: string;
  incrementLabel: string;
  onChange: (value: number) => void;
};

function TravelerRow({
  label,
  value,
  min,
  max,
  decrementLabel,
  incrementLabel,
  onChange,
}: TravelerRowProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div className="flex h-12 items-center text-[var(--gt-text-secondary)]">
      <div className="min-w-0 flex-1 shrink-0 whitespace-nowrap font-[family-name:var(--font-roboto)] text-base leading-6 tracking-[0.1px] text-[var(--gt-text-muted)]">
        {label}
      </div>

      <div
        className="-m-1 flex items-center p-1"
        aria-label={label}
      >
        <div className="flex select-none items-center whitespace-nowrap">
          <span className="flex min-h-12 min-w-12 items-center justify-center">
            <StepperButton
              ariaLabel={decrementLabel}
              disabled={!canDecrement}
              onClick={() => onChange(value - 1)}
            >
              <MinusIcon disabled={!canDecrement} />
            </StepperButton>
          </span>

          <span className="relative min-h-5 min-w-2 text-center">
            <span className="text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-secondary)]">
              {value}
            </span>
          </span>

          <span className="flex min-h-12 min-w-12 items-center justify-center">
            <StepperButton
              ariaLabel={incrementLabel}
              disabled={!canIncrement}
              onClick={() => onChange(value + 1)}
            >
              <PlusIcon disabled={!canIncrement} />
            </StepperButton>
          </span>
        </div>
      </div>
    </div>
  );
}

type StepperButtonProps = {
  ariaLabel: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

function StepperButton({
  ariaLabel,
  disabled = false,
  onClick,
  children,
}: StepperButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={[
        "relative inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded px-2",
        "mx-2 my-2 select-none font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px]",
        disabled
          ? "cursor-default bg-[rgba(60,64,67,0.12)] text-[rgba(60,64,67,0.38)]"
          : "bg-[var(--gt-pill-active-bg)] text-[var(--gt-blue-dark)] hover:bg-[#d2e3fc]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function MinusIcon({ disabled }: { disabled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className={disabled ? "fill-[rgba(60,64,67,0.38)]" : "fill-[var(--gt-blue-dark)]"}
    >
      <path d="M20 13H4v-2h16v2z" />
    </svg>
  );
}

function PlusIcon({ disabled }: { disabled: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className={disabled ? "fill-[rgba(60,64,67,0.38)]" : "fill-[var(--gt-blue-dark)]"}
    >
      <path d="M20 13h-7v7h-2v-7H4v-2h7V4h2v7h7v2z" />
    </svg>
  );
}
