import { Skeleton, SkeletonGrid } from "./Skeleton";

/**
 * Fallback de carregamento para páginas de listagem.
 */
export default function SkeletonPage({
  count = 6,
  label = "Carregando...",
  compact = false,
}) {
  return (
    <div
      className="section-padding"
      role="status"
      aria-live="polite"
      aria-label={label}
      aria-busy="true"
    >
      <div className="container">
        {!compact && (
          <div
            style={{
              maxWidth: 640,
              margin: "0 auto 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Skeleton height="0.9rem" width="30%" />
            <Skeleton height="2.4rem" width="72%" />
            <Skeleton height="1rem" width="90%" />
          </div>
        )}
        <SkeletonGrid count={count} label={label} />
      </div>
    </div>
  );
}
