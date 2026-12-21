"use client";

import { useState } from "react";
import Link from "next/link";
import { mediaUrl } from "@/config/site";

export default function SacerdoteCard({ sacerdote }) {
  const imagemInicial = mediaUrl(sacerdote.foto_url);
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
                className="fa-solid fa-user placeholder-icon"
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