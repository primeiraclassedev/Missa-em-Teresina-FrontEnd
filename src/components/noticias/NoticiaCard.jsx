"use client";

import Link from "next/link";
import { IMAGEM_PADRAO_NOTICIA } from "@/config/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function NoticiaCard({ noticia }) {
  function handleImageError(event) {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied === "true") return;
    img.dataset.fallbackApplied = "true";
    img.src = IMAGEM_PADRAO_NOTICIA;
  }

  return (
    <article className="church-app-card">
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
          <Icon name="calendar" size={14} /> {noticia.dataFormatada}
        </span>

        <h3 className="card-title">
          <Link href={`/noticias/${noticia.id}`}>{noticia.titulo}</Link>
        </h3>
      </div>

      <div className="card-footer">
        <Button
          href={`/noticias/${noticia.id}`}
          variant="secondary"
          fullWidth
        >
          Ler notícia
        </Button>
      </div>
    </article>
  );
}
