"use client";

import Link from "next/link";
import BadgeData from "./BadgeData";

const IMAGEM_PADRAO = "/img/logo_missa_em_teresina.png";

export default function MissaCard({ missa }) {
  const imagemInicial =
    missa.imagem &&
    typeof missa.imagem === "string" &&
    missa.imagem.trim() !== "" &&
    !missa.imagem.includes("null") &&
    !missa.imagem.includes("undefined")
      ? missa.imagem
      : IMAGEM_PADRAO;

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${missa.lat},${missa.lon}`;
  const distanciaFormatada =
    missa.distanciaKm != null
      ? `${Number(missa.distanciaKm).toFixed(1).replace(".", ",")} km`
      : null;

  function handleImageError(event) {
    const img = event.currentTarget;
    // Evita loop infinito caso a imagem padrão também falhe
    if (img.dataset.fallbackApplied === "true") return;

    img.dataset.fallbackApplied = "true";
    img.src = IMAGEM_PADRAO;
  }

  return (
    <article className="missa-card">
      <div className="missa-card__figure">
        <Link href={`/igrejas/${missa.slug}`}>
          <img
            src={imagemInicial}
            alt={missa.nome}
            className="missa-card__img"
            onError={handleImageError}
          />
        </Link>
        <div className="missa-card__badge">
          <BadgeData
            proximaDataIso={missa.proximaDataIso}
            proximaDataBr={missa.proximaDataBr}
          />
        </div>
      </div>

      <div className="missa-card__content">
        <div className="missa-card__time">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span>{missa.horario}</span>
        </div>

        <h3 className="missa-card__title">
          <Link href={`/igrejas/${missa.slug}`}>{missa.nome}</Link>
        </h3>

        <div className="missa-card__location">
          <span className="missa-card__neighborhood">
            {missa.bairro}
            {distanciaFormatada ? ` • ${distanciaFormatada}` : ""}
          </span>
          <p className="missa-card__address">{missa.endereco}</p>
        </div>

        <div className="missa-card__actions">
          <Link
            href={`/igrejas/${missa.slug}`}
            className="btn-action btn-action--secondary"
          >
            Horários
          </Link>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-action btn-action--primary"
          >
            Mapa
          </a>
        </div>
      </div>
    </article>
  );
}