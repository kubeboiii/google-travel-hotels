const FOOTER_LINKS = [
  { label: "About", href: "https://about.google/?hl=en-US", ariaLabel: "About Google Travel" },
  { label: "Privacy", href: "https://policies.google.com/privacy?hl=en-US" },
  { label: "Terms", href: "https://policies.google.com/terms?hl=en-US" },
  {
    label: "Join user studies",
    href: "https://google.qualtrics.com/jfe/form/SV_3NMIMtX0F2zkakR?reserved%3D1%26utm_source%3DFooter%2520link%26utm_medium%3Down_web%26%20utm_campaign%3DQ1%26productTag%3Dothr%26campaignDate%3DMarch2020%26referral_code%3DUXTX379748&Q_Language=en-US",
  },
  { label: "Feedback", href: "https://www.google.com/#0" },
  { label: "Help Center", href: "https://support.google.com/travel/?hl=en-US#topic=7687750" },
];

export function SiteFooter() {
  return (
    <footer className="my-6 border-t border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)] font-[family-name:var(--font-roboto)] text-sm tracking-[0.2px] text-[var(--gt-text-muted)]">
      <div className="mb-2 mt-4 flex flex-wrap items-center justify-center">
        <button
          type="button"
          className="relative mx-2 inline-flex h-8 min-w-[64px] cursor-default select-none items-center justify-center rounded-[18px] border border-solid border-[var(--gt-pill-border)] pl-[15px] pr-[11px] font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <span className="overflow-hidden text-ellipsis whitespace-nowrap">
            <span>Currency</span>
            <span> · INR</span>
          </span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            focusable="false"
            aria-hidden
            className="fill-[var(--gt-blue)]"
          >
            <path d="M7 10l5 5 5-5H7z" />
          </svg>
        </button>
      </div>

      <div className="mx-4 mb-2 mt-4 text-center leading-5">
        <div>
          <span
            aria-hidden
            className="mb-2 mr-1 mt-1.5 inline-block size-1.5 rounded-full bg-[var(--gt-text-muted)] align-middle"
          />
          <span className="font-bold text-[var(--gt-pill-text)]">
            Electronic City Phase I, Electronic City, Bengaluru, Karnataka, India
          </span>{" "}
          - From your Internet address
        </div>
        <a
          href="https://support.google.com/websearch/answer/179386?gl=IN&hl=en-US"
          aria-label="Learn more about location link"
          className="cursor-pointer text-[var(--gt-blue)]"
        >
          Learn more
        </a>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center justify-center">
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.ariaLabel}
            className="mt-1 cursor-pointer px-2.5 py-1.5 text-center text-[var(--gt-blue)]"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="mt-2.5 text-center">
        <p className="mx-4 mb-4">
          Displayed currencies may differ from the currencies used to book properties.{" "}
          <a
            href="https://www.google.com/googlefinance/disclaimer?hl=en-US&gl=IN"
            aria-label="Learn more about currencies"
            className="cursor-pointer text-[var(--gt-blue)]"
          >
            Learn more
          </a>
        </p>
      </div>
    </footer>
  );
}
