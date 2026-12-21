"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

function copiarComFallback(texto) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(texto).catch(() => copiarLegacy(texto));
  }
  return Promise.resolve(copiarLegacy(texto));
}

function copiarLegacy(texto) {
  try {
    const input = document.createElement("input");
    input.value = texto;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  } catch {
    // Sem suporte à cópia: ignora silenciosamente.
  }
}

/**
 * Botões de compartilhamento unificados (WhatsApp, Facebook, X, Telegram e copiar link).
 * Usa a URL atual da página no momento do clique.
 */
export default function ShareButtons({
  text,
  twitterText,
  label = "Compartilhar",
  copyLabel = "Copiar link",
  className = "",
}) {
  const [copiado, setCopiado] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const urlAtual = () =>
    typeof window !== "undefined" ? window.location.href : "";

  const textoCompartilhar =
    text || "Confira este conteúdo do Missa em Teresina";
  const textoTwitter = twitterText || textoCompartilhar;

  function abrir(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function compartilhar(rede) {
    const url = urlAtual();

    const destinos = {
      whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `${textoCompartilhar}: ${url}`
      )}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url
      )}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        textoTwitter
      )}&url=${encodeURIComponent(url)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(`${textoCompartilhar}: ${url}`)}`,
    };

    if (destinos[rede]) abrir(destinos[rede]);
  }

  async function copiarLink() {
    await copiarComFallback(urlAtual());
    setCopiado(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiado(false), 2000);
  }

  const botoes = [
    { rede: "whatsapp", nome: "WhatsApp" },
    { rede: "facebook", nome: "Facebook" },
    { rede: "twitter", nome: "X (Twitter)" },
    { rede: "telegram", nome: "Telegram" },
  ];

  return (
    <div
      className={`ui-share ${className}`.trim()}
      role="group"
      aria-label={label}
    >
      {botoes.map(({ rede, nome }) => (
        <button
          key={rede}
          type="button"
          className={`ui-share__btn ui-share__btn--${rede}`}
          onClick={() => compartilhar(rede)}
          title={`Compartilhar no ${nome}`}
          aria-label={`Compartilhar no ${nome}`}
        >
          <Icon name={rede} size={18} />
        </button>
      ))}

      <button
        type="button"
        className={`ui-share__btn ui-share__btn--copy ${
          copiado ? "is-copied" : ""
        }`.trim()}
        onClick={copiarLink}
        title={copyLabel}
        aria-label={copyLabel}
      >
        <Icon name={copiado ? "check" : "link"} size={18} />
      </button>

      <span className="ui-sr-only" role="status" aria-live="polite">
        {copiado ? "Link copiado!" : ""}
      </span>
    </div>
  );
}
