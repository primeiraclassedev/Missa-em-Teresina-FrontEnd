import Link from "next/link";

const VARIANT_CLASS = {
  primary: "ui-btn--primary",
  secondary: "ui-btn--secondary",
  ghost: "ui-btn--ghost",
  destructive: "ui-btn--destructive",
};

const SIZE_CLASS = {
  sm: "ui-btn--sm",
  md: "",
  lg: "ui-btn--lg",
};

/**
 * Botão único do sistema.
 * - variantes: primary | secondary | ghost | destructive
 * - tamanhos: sm | md | lg
 * - `loading` mostra spinner e bloqueia o clique
 * - `href` renderiza um <Link>; `external` adiciona target/rel seguros
 * - `iconOnly` era o caso de botão só com ícone (passe aria-label)
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external = false,
  loading = false,
  loadingText,
  disabled = false,
  fullWidth = false,
  className = "",
  type = "button",
  icon = null,
  iconRight = null,
  ...props
}) {
  const classes = [
    "ui-btn",
    VARIANT_CLASS[variant] || VARIANT_CLASS.primary,
    SIZE_CLASS[size] || "",
    fullWidth ? "ui-btn--full" : "",
    loading ? "ui-btn--loading" : "",
    !children ? "ui-btn--icon" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading && <span className="ui-spinner" aria-hidden="true" />}
      {icon && !loading && (
        <span className="ui-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children ? (
        <span className="ui-btn__label">
          {loading && loadingText ? loadingText : children}
        </span>
      ) : null}
      {iconRight && !loading && (
        <span className="ui-btn__icon" aria-hidden="true">
          {iconRight}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
}
