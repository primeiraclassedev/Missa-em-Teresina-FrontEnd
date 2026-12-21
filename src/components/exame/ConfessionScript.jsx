"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function ConfessionScript({ scriptText, onClear }) {
  const [copied, setCopied] = useState(false);
  const [erroCopia, setErroCopia] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptText);
      setCopied(true);
      setErroCopia(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErroCopia(true);
    }
  };

  return (
    <section className="script-container" aria-labelledby="script-title">
      <h2 id="script-title" className="script-title">
        Modo Confessionário
      </h2>
      <div id="confession-script" className="pre-line">
        {scriptText}
      </div>

      <div className="action-btns">
        <Button
          type="button"
          variant="secondary"
          onClick={handleCopy}
          icon={
            <Icon name={copied ? "check" : "copy"} size={16} />
          }
        >
          {copied ? "Copiado!" : "Copiar texto"}
        </Button>
        <Button type="button" variant="destructive" onClick={onClear}>
          Limpar tudo
        </Button>
      </div>

      <span className="ui-sr-only" role="status" aria-live="polite">
        {copied
          ? "Texto copiado!"
          : erroCopia
          ? "Não foi possível copiar o texto."
          : ""}
      </span>
    </section>
  );
}
