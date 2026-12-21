"use client";

import { useState } from "react";
import Link from "next/link";
import { mediaUrl } from "@/config/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function IgrejaCard({ igreja }) {
  const imagemInicial = mediaUrl(igreja.imagem_url);
  const [imgErro, setImgErro] = useState(false);

  const distanciaFormatada =
    igreja.distancia_km != null
      ? `${Number(igreja.distancia_km).toFixed(1).replace(".", ",")} km de você`
      : null;

  return (
    <article className="church-app-card">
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
            <div className="card-image-placeholder" aria-hidden="true">
              <Icon name="church" size={45} />
            </div>
          )}
        </Link>

        {distanciaFormatada && (
          <div className="distance-tag">
            <Icon name="navigation" size={13} /> {distanciaFormatada}
          </div>
        )}
      </div>

      <div className="card-body">
        <span className="card-neighborhood">{igreja.bairro}</span>

        <h3 className="card-title">
          <Link href={`/igrejas/${igreja.slug}`}>{igreja.nome}</Link>
        </h3>

        <div className="card-info-item">
          <span className="icon" aria-hidden="true">
            <Icon name="mapPin" size={18} />
          </span>
          <p>{igreja.endereco}</p>
        </div>

        {igreja.telefone && (
          <div className="card-info-item">
            <span className="icon" aria-hidden="true">
              <Icon name="phone" size={18} />
            </span>
            <p>{igreja.telefone}</p>
          </div>
        )}
      </div>

      <div className="card-footer">
        <Button
          href={`/igrejas/${igreja.slug}`}
          variant="secondary"
          fullWidth
        >
          Ver detalhes
        </Button>
      </div>
    </article>
  );
}
