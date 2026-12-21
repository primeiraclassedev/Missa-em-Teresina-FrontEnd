import Button from "./Button";

export default function EmptyState({
  icon = null,
  title,
  description,
  action,
  actionHref,
  actionVariant = "primary",
  secondaryAction,
  secondaryHref,
  children,
  className = "",
}) {
  return (
    <div className={`ui-empty ${className}`.trim()}>
      {icon && (
        <div className="ui-empty__icon" aria-hidden="true">
          {icon}
        </div>
      )}
      {title && <h2 className="ui-empty__title">{title}</h2>}
      {description && <p className="ui-empty__description">{description}</p>}
      {children}
      {(action || secondaryAction) && (
        <div className="ui-empty__actions">
          {action && actionHref && (
            <Button href={actionHref} variant={actionVariant}>
              {action}
            </Button>
          )}
          {secondaryAction && secondaryHref && (
            <Button href={secondaryHref} variant="secondary">
              {secondaryAction}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
