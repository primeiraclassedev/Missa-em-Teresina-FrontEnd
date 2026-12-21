"use client";

import { useEffect, useId, useRef } from "react";
import Button from "./Button";
import Icon from "./Icon";

/**
 * Diálogo de confirmação acessível (substitui window.confirm).
 * - Fecha com Esc ou clique no fundo
 * - Foca o primeiro botão ao abrir e devolve o foco ao fechar
 */
export default function ConfirmDialog({
  open,
  title = "Confirmar ação",
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
  variant = "destructive",
  loading = false,
}) {
  const tituloId = useId();
  const descricaoId = useId();
  const dialogRef = useRef(null);
  const focoAnteriorRef = useRef(null);
  const onCancelRef = useRef(onCancel);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    if (!open) return;

    focoAnteriorRef.current = document.activeElement;
    const primeiroBotao = dialogRef.current?.querySelector("button");
    primeiroBotao?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancelRef.current?.();
        return;
      }

      if (event.key !== "Tab") return;

      const focaveis = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focaveis || focaveis.length === 0) return;

      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];

      if (event.shiftKey && document.activeElement === primeiro) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primeiro.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (focoAnteriorRef.current instanceof HTMLElement) {
        focoAnteriorRef.current.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="ui-modal" role="presentation" onMouseDown={onCancel}>
      <div
        ref={dialogRef}
        className="ui-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        aria-describedby={description ? descricaoId : undefined}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="ui-modal__icon" aria-hidden="true">
          <Icon name="alertTriangle" size={24} />
        </div>
        <h2 id={tituloId} className="ui-modal__title">
          {title}
        </h2>
        {description && (
          <p id={descricaoId} className="ui-modal__description">
            {description}
          </p>
        )}
        <div className="ui-modal__actions">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
