"use client";

import { useState } from "react";
import Link from "next/link";
import { mediaUrl } from "@/config/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function SacerdoteCard({ sacerdote }) {
  const imagemInicial = mediaUrl(sacerdote.foto_url);
  const [imgErro, setImgErro] = useState(false);

  return (
    <article className="church-app-card">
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
            <div className="card-image-placeholder" aria-hidden="true">
              <Icon name="user" size={45} />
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
        <Button
          href={`/sacerdotes/${sacerdote.slug}`}
          variant="secondary"
          fullWidth
        >
          Ver detalhes
        </Button>
      </div>
    </article>
  );
}
