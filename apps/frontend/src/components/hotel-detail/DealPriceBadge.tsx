type DealPriceBadgeProps = {
  price: string;
  discount: string;
  ariaLabel: string;
};

export function DealPriceBadge({ price, discount, ariaLabel }: DealPriceBadgeProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className="inline-flex min-w-[139px] shrink-0 cursor-default select-none flex-col items-end rounded-lg bg-[var(--gt-blue)] px-3.5 py-2 text-white shadow-[0_2px_4px_rgba(32,33,36,0.16)] antialiased"
    >
      <div className="flex w-full items-center justify-end whitespace-nowrap">
        <span className="mr-2 rounded border border-solid border-white px-[3px] py-px font-[family-name:var(--font-roboto)] text-xs uppercase leading-4 tracking-[0.3px]">
          DEAL
        </span>
        <span className="font-[family-name:var(--font-roboto)] text-xl font-medium leading-6 tracking-[0.3px]">
          {price}
        </span>
      </div>
      <span className="w-full text-right font-[family-name:var(--font-roboto)] text-xs leading-4 tracking-[0.3px]">
        {discount}
      </span>
    </button>
  );
}
