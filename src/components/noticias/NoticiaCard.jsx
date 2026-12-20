"use client";

import Link from "next/link";

const IMAGEM_PADRAO_NOTICIA = "/img/igreja-placeholder.webp";

export default function NoticiaCard({ noticia }) {
  function handleImageError(event) {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = IMAGEM_PADRAO_NOTICIA;
  }

  return (
    <div className="church-app-card">
      <div className="card-image-wrapper">
        <Link
          href={`/noticias/${noticia.id}`}
          aria-label={`Ver detalhes de ${noticia.titulo}`}
        >
          <img
            src={noticia.imagem || IMAGEM_PADRAO_NOTICIA}
            alt={noticia.titulo}
            className="card-image"
            loading="lazy"
            onError={handleImageError}
          />
        </Link>
      </div>

      <div className="card-body">
        <span className="card-neighborhood">
          <i className="far fa-calendar-alt" aria-hidden="true"></i>{" "}
          {noticia.dataFormatada}
        </span>

        <h3 className="card-title">
          <Link href={`/noticias/${noticia.id}`}>{noticia.titulo}</Link>
        </h3>
      </div>

      <div className="card-footer">
        <Link
          href={`/noticias/${noticia.id}`}
          className="btn btn-outline-primary full-width"
        >
          Ler notícia
        </Link>
      </div>
    </div>
  );
}