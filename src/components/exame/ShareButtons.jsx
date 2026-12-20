"use client";

import { useState } from "react";

export default function ShareButtons({
  text = "Prepare-se para confissão fazendo seu exame de consciência",
  twitterText = "Prepare-se para confissão fazendo seu exame de consciência.",
}) {
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";

  const openShare = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    const currentUrl = getCurrentUrl();
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = currentUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="share-buttons">
      <button
        type="button"
        className="share-btn whatsapp"
        title="Compartilhar no WhatsApp"
        aria-label="Compartilhar no WhatsApp"
        onClick={() => {
          const url = getCurrentUrl();
          openShare(
            `https://api.whatsapp.com/send?text=${encodeURIComponent(
              `${text}: ${url}`
            )}`
          );
        }}
      >
        <i className="fa-brands fa-whatsapp"></i>
      </button>

      <button
        type="button"
        className="share-btn facebook"
        title="Compartilhar no Facebook"
        aria-label="Compartilhar no Facebook"
        onClick={() => {
          const url = getCurrentUrl();
          openShare(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              url
            )}`
          );
        }}
      >
        <i className="fa-brands fa-facebook-f"></i>
      </button>

      <button
        type="button"
        className="share-btn twitter"
        title="Compartilhar no Twitter"
        aria-label="Compartilhar no Twitter"
        onClick={() => {
          const url = getCurrentUrl();
          openShare(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(
              twitterText
            )}&url=${encodeURIComponent(url)}`
          );
        }}
      >
        <i className="fa-brands fa-x-twitter"></i>
      </button>

      <button
        type="button"
        className="share-btn telegram"
        title="Compartilhar no Telegram"
        aria-label="Compartilhar no Telegram"
        onClick={() => {
          const url = getCurrentUrl();
          openShare(
            `https://t.me/share/url?url=${encodeURIComponent(
              url
            )}&text=${encodeURIComponent(`${text}: ${url}`)}`
          );
        }}
      >
        <i className="fa-brands fa-telegram"></i>
      </button>

      <button
        type="button"
        className="share-btn copy"
        title="Copiar link"
        aria-label="Copiar link"
        onClick={handleCopy}
      >
        <i className={copied ? "fa-solid fa-check" : "fa-solid fa-link"}></i>
      </button>
    </div>
  );
}