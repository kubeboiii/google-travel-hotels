type StarRatingDisplayProps = {
  rating: string;
  reviews: string;
  label?: string;
};

function StarIcon({ fill }: { fill: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="shrink-0"
      style={{ fill }}
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
    </svg>
  );
}

export function StarRatingDisplay({ rating, reviews, label }: StarRatingDisplayProps) {
  const numericRating = Number.parseFloat(rating);
  const fillPercent = Number.isFinite(numericRating)
    ? Math.min(100, Math.max(0, (numericRating / 5) * 100))
    : 0;

  return (
    <span
      aria-label={`${rating} out of 5 stars from ${reviews} reviews`}
      className="inline-flex flex-wrap items-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[#5f6368]"
    >
      <span className="mr-[5px]">{rating}</span>
      <span className="relative inline-flex h-3 w-[60px] shrink-0">
        <span className="flex">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={`empty-${index}`} fill="#dadce0" />
          ))}
        </span>
        <span
          className="absolute inset-y-0 left-0 flex overflow-hidden"
          style={{ width: `${fillPercent}%` }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={`full-${index}`} fill="#fbbc04" />
          ))}
        </span>
      </span>
      <span className="ml-1">({reviews})</span>
      {label ? (
        <>
          <span aria-hidden className="mx-[5px] text-[var(--gt-text-muted)]">
            •
          </span>
          <span className="text-[var(--gt-text-muted)]">{label}</span>
        </>
      ) : null}
    </span>
  );
}
