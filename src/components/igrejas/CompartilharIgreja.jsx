"use client";

import { useState } from "react";

export default function CompartilharIgreja({ nomeIgreja }) {
  const [copiado, setCopiado] = useState(false);

  function obterUrlAtual() {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }

  function compartilhar(rede, event) {
    event.preventDefault();
    const currentUrl = obterUrlAtual();
    const text = `Confira horários de celebrações da ${nomeIgreja}: ${currentUrl}`;
    const twitterText = `Confira os horários de celebrações da ${nomeIgreja}.`;

    const urls = {
      whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterText)}&url=${encodeURIComponent(currentUrl)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(text)}`,
    };

    const destino = urls[rede];
    if (destino) {
      window.open(destino, "_blank", "noopener,noreferrer");
    }
  }

  async function copiarLink(event) {
    event.preventDefault();
    const currentUrl = obterUrlAtual();

    try {
      await navigator.clipboard.writeText(currentUrl);
    } catch {
      const input = document.createElement("input");
      input.value = currentUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }

    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <div className="share-buttons" id="igreja">
      <span className="share-label"></span>

      <a
        href="#"
        className="share-btn whatsapp"
        onClick={(e) => compartilhar("whatsapp", e)}
        title="Compartilhar no WhatsApp"
        aria-label="Compartilhar no WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      <a
        href="#"
        className="share-btn facebook"
        onClick={(e) => compartilhar("facebook", e)}
        title="Compartilhar no Facebook"
        aria-label="Compartilhar no Facebook"
      >
        <i className="fa-brands fa-facebook-f"></i>
      </a>

      <a
        href="#"
        className="share-btn twitter"
        onClick={(e) => compartilhar("twitter", e)}
        title="Compartilhar no Twitter"
        aria-label="Compartilhar no Twitter"
      >
        <i className="fa-brands fa-x-twitter"></i>
      </a>

      <a
        href="#"
        className="share-btn telegram"
        onClick={(e) => compartilhar("telegram", e)}
        title="Compartilhar no Telegram"
        aria-label="Compartilhar no Telegram"
      >
        <i className="fa-brands fa-telegram"></i>
      </a>

      <button
        type="button"
        className="share-btn copy"
        onClick={copiarLink}
        title="Copiar link"
        aria-label="Copiar link"
      >
        <i className={copiado ? "fa-solid fa-check" : "fa-solid fa-link"}></i>
      </button>
    </div>
  );
}