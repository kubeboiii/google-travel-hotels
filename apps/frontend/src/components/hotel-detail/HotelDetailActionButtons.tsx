import type { ReactNode } from "react";

type HotelDetailActionButtonsProps = {
  hotelName: string;
  websiteUrl?: string;
  directionsUrl?: string;
};

function OutlinedActionButton({
  icon,
  label,
  href,
  ariaLabel,
}: {
  icon: ReactNode;
  label: string;
  href?: string;
  ariaLabel?: string;
}) {
  const className =
    "relative inline-flex h-8 min-w-[64px] items-center gap-2 rounded-2xl border border-solid border-[var(--gt-pill-border)] py-2 pl-[11px] pr-[15px] font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.15px] text-[var(--gt-blue)] antialiased";

  const content = (
    <>
      {icon}
      <span>{label}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel ?? label}
        className={`${className} no-underline`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? label}
      className={`${className} cursor-default select-none`}
    >
      {content}
    </button>
  );
}

export function HotelDetailActionButtons({
  hotelName,
  websiteUrl,
  directionsUrl,
}: HotelDetailActionButtonsProps) {
  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {websiteUrl ? (
          <OutlinedActionButton
            href={websiteUrl}
            ariaLabel={`Visit site for ${hotelName}`}
            label="Website"
            icon={<WebsiteIcon />}
          />
        ) : null}

        {directionsUrl ? (
          <OutlinedActionButton
            href={directionsUrl}
            ariaLabel="Directions"
            label="Directions"
            icon={<DirectionsIcon />}
          />
        ) : null}

        <OutlinedActionButton
          label="Save"
          ariaLabel={`Save ${hotelName} to collection`}
          icon={<SaveIcon />}
        />

        <OutlinedActionButton label="Share" icon={<ShareIcon />} />
      </div>

      <button
        type="button"
        className="inline-flex h-8 shrink-0 cursor-default select-none items-center justify-center rounded-2xl bg-[var(--gt-blue)] px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.15px] text-white antialiased"
      >
        Check availability
      </button>
    </div>
  );
}

function WebsiteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-blue)]">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-.61.08-1.21.21-1.78L8.99 15v1c0 1.1.9 2 2 2v1.93C7.06 19.43 4 16.07 4 12zm13.89 5.4c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41C17.92 5.77 20 8.65 20 12c0 2.08-.81 3.98-2.11 5.4z" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="m21.41 10.59-7.99-8a1.993 1.993 0 0 0-2.83 0l-8.01 8c-.78.78-.78 2.05 0 2.83l8.01 8c.39.39.9.59 1.41.59.51 0 1.02-.2 1.41-.59l7.99-8c.8-.79.8-2.05.01-2.83zM12.01 20 4 12l8-8 8 8-7.99 8z" />
      <path d="M8 11v4h2v-3h3.5v2.5L17 11l-3.5-3.5V10H9c-.55 0-1 .45-1 1z" />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-blue)]">
      <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-blue)]">
      <path d="M18 16c-.79 0-1.5.31-2.03.81L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.53.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.48.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.05 4.12c-.05.22-.09.45-.09.69 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3zm0-12c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM6 13c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm12 7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
    </svg>
  );
}
