const VARIANT_CLASS = {
  default: "ui-badge--default",
  accent: "ui-badge--accent",
  primary: "ui-badge--primary",
  outline: "ui-badge--outline",
  success: "ui-badge--success",
  danger: "ui-badge--danger",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}) {
  return (
    <span
      className={`ui-badge ${VARIANT_CLASS[variant] || VARIANT_CLASS.default} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
