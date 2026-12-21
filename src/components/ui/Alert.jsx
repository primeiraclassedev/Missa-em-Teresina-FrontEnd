const VARIANT_CLASS = {
  info: "ui-alert--info",
  success: "ui-alert--success",
  warning: "ui-alert--warning",
  error: "ui-alert--error",
};

export default function Alert({
  children,
  variant = "info",
  className = "",
  ...props
}) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`ui-alert ${VARIANT_CLASS[variant] || VARIANT_CLASS.info} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
