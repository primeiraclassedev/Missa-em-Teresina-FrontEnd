/**
 * Campos de formulário acessíveis do sistema.
 * Field conecta label, hint e erro via aria-describedby/aria-invalid.
 */

export function Field({
  id,
  label,
  error,
  hint,
  required = false,
  className = "",
  children,
}) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint && !error ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const controlProps = {
    id,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div
      className={`ui-field ${error ? "ui-field--error" : ""} ${className}`.trim()}
    >
      {label && (
        <label className="ui-field__label" htmlFor={id}>
          {label}
          {required && (
            <span className="ui-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}

      {typeof children === "function" ? children(controlProps) : children}

      {hint && !error && (
        <small id={hintId} className="ui-field__hint">
          {hint}
        </small>
      )}
      {error && (
        <small id={errorId} className="ui-field__error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}

export function Input({ className = "", ...props }) {
  return <input className={`ui-input ${className}`.trim()} {...props} />;
}

export function Textarea({ className = "", rows = 5, ...props }) {
  return (
    <textarea rows={rows} className={`ui-textarea ${className}`.trim()} {...props} />
  );
}

export function Select({ className = "", children, ...props }) {
  return (
    <select className={`ui-select ${className}`.trim()} {...props}>
      {children}
    </select>
  );
}
