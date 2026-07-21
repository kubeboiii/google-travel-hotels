"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type NavId = "explore" | "flights" | "hotels" | "vacation-rentals";

type NavItem = {
  id: NavId;
  label: string;
  icon: ReactNode;
};

const NAV_ITEMS: NavItem[] = [
  { id: "explore", label: "Explore", icon: <ExploreIcon /> },
  { id: "flights", label: "Flights", icon: <FlightsIcon /> },
  { id: "hotels", label: "Hotels", icon: <HotelsIcon /> },
  {
    id: "vacation-rentals",
    label: "Vacation rentals",
    icon: <VacationRentalsIcon />,
  },
];

export function Navbar() {
  const [active, setActive] = useState<NavId>("hotels");

  return (
    <header className="relative flex h-16 w-full items-center justify-between border-b border-[var(--gt-header-border)] bg-[var(--gt-bg)] px-2 text-[13px] leading-[27px] tracking-[0.2px] text-[var(--gt-text)] select-none">
      {/* Skip links — focusable only */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-2xl focus:bg-[var(--gt-bg)] focus:px-6 focus:py-2 focus:text-sm focus:font-medium focus:tracking-[0.15px] focus:text-[var(--gt-blue)] focus:shadow-md"
      >
        Skip to main content
      </a>

      {/* Left: menu + Google logo */}
      <div className="flex shrink-0 items-center pr-[25px]">
        <button
          type="button"
          aria-label="Main menu"
          className="mx-1 flex size-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full hover:bg-black/[0.06]"
        >
          <MenuIcon />
        </button>
        <a
          href="https://www.google.com/"
          aria-label="Google"
          className="relative top-0.5 flex h-6 w-[74px] cursor-pointer items-center"
        >
          <Image
            src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg"
            alt=""
            width={74}
            height={24}
            className="h-6 w-[74px]"
            priority
          />
        </a>
      </div>

      {/* Center: travel nav pills (left-aligned, grows to fill) */}
      <div className="flex min-w-0 flex-1 items-center">
        <nav
          className="flex h-12 items-center overflow-x-auto pl-1"
          aria-label="Travel"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative my-1 mr-1.5 inline-flex h-10 min-w-16 cursor-pointer items-center justify-center gap-2 rounded-[20px] px-4 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] antialiased whitespace-nowrap outline-none",
                  isActive
                    ? "border border-transparent bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
                    : "border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] text-[var(--gt-pill-text)] hover:bg-black/[0.04]",
                ].join(" ")}
              >
                <span
                  className={
                    isActive
                      ? "text-[var(--gt-pill-active-text)]"
                      : "text-[var(--gt-icon)]"
                  }
                  aria-hidden
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: apps + account */}
      <div className="flex shrink-0 items-center justify-end pl-0.5 pr-1">
        <a
          href="https://www.google.co.in/intl/en/about/products"
          aria-label="Google apps"
          className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full p-2 hover:bg-black/[0.06]"
        >
          <AppsIcon />
        </a>
        <a
          href="https://accounts.google.com/"
          aria-label="Google Account: Himanshu Wankhade (himanshu.wankhade@scaler.com)"
          className="ml-1.5 inline-flex size-10 cursor-pointer items-center justify-center rounded-full p-1 hover:bg-black/[0.06]"
        >
          <Image
            src="/assets/ui/avatar-32.png"
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-full"
          />
        </a>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      focusable="false"
      viewBox="0 0 24 24"
      className="size-6 fill-[var(--gt-icon)]"
      aria-hidden
    >
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
    </svg>
  );
}

function AppsIcon() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 24 24"
      className="size-6 fill-[var(--gt-icon)]"
    >
      <path d="M6,8c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM12,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM6,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM6,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM12,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM16,6c0,1.1 0.9,2 2,2s2,-0.9 2,-2 -0.9,-2 -2,-2 -2,0.9 -2,2zM12,8c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM18,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM18,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2z" />
    </svg>
  );
}

function ExploreIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] fill-current"
      focusable="false"
      aria-hidden
    >
      <path d="M19.3,16.9c0.4-0.7,0.7-1.5,0.7-2.4c0-2.5-2-4.5-4.5-4.5S11,12,11,14.5s2,4.5,4.5,4.5c0.9,0,1.7-0.3,2.4-0.7l3.2,3.2 l1.4-1.4L19.3,16.9z M15.5,17c-1.4,0-2.5-1.1-2.5-2.5s1.1-2.5,2.5-2.5s2.5,1.1,2.5,2.5S16.9,17,15.5,17z M12,20v2 C6.48,22,2,17.52,2,12C2,6.48,6.48,2,12,2c4.84,0,8.87,3.44,9.8,8h-2.07c-0.64-2.46-2.4-4.47-4.73-5.41V5c0,1.1-0.9,2-2,2h-2v2 c0,0.55-0.45,1-1,1H8v2h2v3H9l-4.79-4.79C4.08,10.79,4,11.38,4,12C4,16.41,7.59,20,12,20z" />
    </svg>
  );
}

function FlightsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] fill-current"
      focusable="false"
      aria-hidden
    >
      <path d="M3.29,6.56l1.41-1.41l9.55,2.47l3.89-3.89c0.59-0.59,1.53-0.59,2.12,0s0.59,1.53,0,2.12l-3.89,3.89l2.47,9.55l-1.41,1.41 l-4.24-7.78l-3.89,3.89l0.35,2.47L8.6,20.35l-1.77-3.18L3.65,15.4l1.06-1.06l2.47,0.35l3.89-3.89L3.29,6.56z" />
    </svg>
  );
}

function HotelsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] fill-current"
      focusable="false"
      aria-hidden
    >
      <path d="M7 14c1.66 0 3-1.34 3-3S8.66 8 7 8s-3 1.34-3 3 1.34 3 3 3zm12-7h-8v8H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
  );
}

function VacationRentalsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] fill-current"
      focusable="false"
      aria-hidden
    >
      <path d="M19,9.3V4h-3v2.6L12,3L2,12h3v8h5v-6h4v6h5v-8h3L19,9.3z M10,10c0-1.1,0.9-2,2-2s2,0.9,2,2H10z" />
    </svg>
  );
}
