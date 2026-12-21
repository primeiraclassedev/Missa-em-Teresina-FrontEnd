export function Skeleton({
  width = "100%",
  height = "1rem",
  radius = "var(--radius-sm)",
  className = "",
}) {
  return (
    <span
      className={`ui-skeleton ${className}`.trim()}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className = "" }) {
  return (
    <span className={`ui-skeleton-text ${className}`.trim()} aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          height="0.85rem"
          width={index === lines - 1 ? "65%" : "100%"}
        />
      ))}
    </span>
  );
}

export function SkeletonCard() {
  return (
    <div className="ui-skeleton-card" aria-hidden="true">
      <Skeleton height="180px" radius="var(--radius-lg) var(--radius-lg) 0 0" />
      <div className="ui-skeleton-card__body">
        <Skeleton height="0.75rem" width="35%" />
        <Skeleton height="1.25rem" width="80%" />
        <SkeletonText lines={2} />
        <Skeleton height="2.5rem" radius="var(--radius-md)" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6, label = "Carregando..." }) {
  return (
    <div className="ui-skeleton-grid" role="status" aria-live="polite" aria-label={label}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

export default Skeleton;
