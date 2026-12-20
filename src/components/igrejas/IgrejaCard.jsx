"use client";

import { useState } from "react";
import Link from "next/link";

const MEDIA_BASE_URL = "https://missaemteresina.com.br";

function resolverUrlImagem(url) {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${MEDIA_BASE_URL}${url}`;
  return `${MEDIA_BASE_URL}/${url}`;
}

export default function IgrejaCard({ igreja }) {
  const imagemInicial = resolverUrlImagem(igreja.imagem_url);
  const [imgErro, setImgErro] = useState(false);

  const distanciaFormatada =
    igreja.distancia_km != null
      ? `${Number(igreja.distancia_km).toFixed(1).replace(".", ",")} km de você`
      : null;

  return (
    <div className="church-app-card">
      <div className="card-image-wrapper">
        <Link
          href={`/igrejas/${igreja.slug}`}
          aria-label={`Ver detalhes de ${igreja.nome}`}
        >
          {imagemInicial && !imgErro ? (
            <img
              src={imagemInicial}
              alt={igreja.nome}
              className="card-image"
              loading="lazy"
              onError={() => setImgErro(true)}
            />
          ) : (
            <div className="card-image-placeholder">
              <svg
                width="45"
                height="45"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#4D7FB8"
                strokeWidth="1.5"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 3V7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 5H13.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 10L12 5L18 10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 10V20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 10V20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 20V16.5C9.5 15.7 10.2 15 11 15H13C13.8 15 14.5 15.7 14.5 16.5V20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5 20H19"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </Link>

        {distanciaFormatada && (
          <div className="distance-tag">⚡ {distanciaFormatada}</div>
        )}
      </div>

      <div className="card-body">
        <span className="card-neighborhood">{igreja.bairro}</span>

        <h3 className="card-title">
          <Link href={`/igrejas/${igreja.slug}`}>{igreja.nome}</Link>
        </h3>

        <div className="card-info-item">
          <span className="icon">📍</span>
          <p>{igreja.endereco}</p>
        </div>

        {igreja.telefone && (
          <div className="card-info-item">
            <span className="icon">📞</span>
            <p>{igreja.telefone}</p>
          </div>
        )}
      </div>

      <div className="card-footer">
        <Link
          href={`/igrejas/${igreja.slug}`}
          className="btn btn-outline-primary full-width"
        >
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}