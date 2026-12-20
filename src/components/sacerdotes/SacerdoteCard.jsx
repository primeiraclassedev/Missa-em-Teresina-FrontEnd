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

export default function SacerdoteCard({ sacerdote }) {
  const imagemInicial = resolverUrlImagem(sacerdote.foto_url);
  const [imgErro, setImgErro] = useState(false);

  return (
    <div className="church-app-card">
      <div className="card-image-wrapper">
        <Link
          href={`/sacerdotes/${sacerdote.slug}`}
          aria-label={`Ver detalhes de ${sacerdote.nome}`}
        >
          {imagemInicial && !imgErro ? (
            <img
              src={imagemInicial}
              alt={sacerdote.nome}
              className="card-image"
              loading="lazy"
              onError={() => setImgErro(true)}
            />
          ) : (
            <div className="card-image-placeholder">
              <i
                className="fa-solid fa-user"
                style={{ fontSize: "40px", color: "#4D7FB8" }}
                aria-hidden="true"
              ></i>
            </div>
          )}
        </Link>
      </div>

      <div className="card-body">
        <span className="card-neighborhood">
          {sacerdote.grau_ordem || "PADRE"}
        </span>

        <h3 className="card-title">
          <Link href={`/sacerdotes/${sacerdote.slug}`}>{sacerdote.nome}</Link>
        </h3>
      </div>

      <div className="card-footer">
        <Link
          href={`/sacerdotes/${sacerdote.slug}`}
          className="btn btn-outline-primary full-width"
        >
          Ver detalhes
        </Link>
      </div>
    </div>
  );
}