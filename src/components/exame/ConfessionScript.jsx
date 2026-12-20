"use client";

import { useState } from "react";

export default function ConfessionScript({ scriptText, onClear }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Erro ao copiar roteiro.");
    }
  };

  return (
    <section className="script-container">
      <h2 className="script-title">Modo Confessionário</h2>
      <div id="confession-script">{scriptText}</div>

      <div className="action-btns">
        <button type="button" className="btn btn-copy" onClick={handleCopy}>
          {copied ? "✅ Copiado!" : "Copiar Texto"}
        </button>
        <button type="button" className="btn btn-clear" onClick={onClear}>
          Limpar Tudo
        </button>
      </div>
    </section>
  );
}