"use client";

import { useState } from "react";
import { mediaUrl } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function CelebracaoCard({ celebracao, hojeIso }) {
  const igreja = celebracao?.igreja || {};
  const imagemInicial = mediaUrl(igreja.imagem_url);
  const [imgErro, setImgErro] = useState(false);

  const ehHoje =
    Boolean(hojeIso) &&
    Boolean(celebracao?.proxima_data_iso) &&
    celebracao.proxima_data_iso === hojeIso;

  const distanciaFormatada =
    igreja.distancia_km != null
      ? `${Number(igreja.distancia_km).toFixed(1).replace(".", ",")} km`
      : null;

  const mapaUrl =
    igreja.latitude != null && igreja.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${igreja.latitude},${igreja.longitude}`
      : null;

  return (
    <article className="cartao-celebracao">
      {/* Imagem */}
      <div className="cartao-imagem">
        {imagemInicial && !imgErro ? (
          <img
            src={imagemInicial}
            alt={igreja.nome || celebracao.nome}
            loading="lazy"
            onError={() => setImgErro(true)}
          />
        ) : (
          <div className="imagem-placeholder">
            <Icon name="church" size={40} aria-hidden="true" />
            <small>{igreja.nome || "Igreja"}</small>
          </div>
        )}

        <div className="etiquetas-imagem">
          <Badge variant="primary">
            {celebracao.categoria_display || celebracao.categoria}
          </Badge>
          {ehHoje && <Badge variant="accent">Hoje</Badge>}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="cartao-conteudo">
        <div className="horario-celebracao">
          <span className="horario-icone" aria-hidden="true">
            <Icon name="clock" size={22} />
          </span>
          <div>
            <strong>{celebracao.horario_inicio || "--:--"}</strong>
            {celebracao.proxima_data && <span>{celebracao.proxima_data}</span>}
          </div>
        </div>

        <h3>{celebracao.nome}</h3>
        <p className="nome-igreja">{igreja.nome}</p>

        {celebracao.descricao_recorrencia && (
          <p className="recorrencia">{celebracao.descricao_recorrencia}</p>
        )}

        {/* Informações */}
        <div className="informacoes-igreja">
          <div className="informacao-item">
            <Icon name="mapPin" size={18} aria-hidden="true" />
            <p>
              {igreja.endereco}
              <br />
              {igreja.bairro}
              {igreja.cidade ? ` — ${igreja.cidade}` : ""}
            </p>
          </div>

          {distanciaFormatada && (
            <div className="informacao-item destaque-distancia">
              <Icon name="navigation" size={18} aria-hidden="true" />
              <p>
                Aproximadamente <strong>{distanciaFormatada}</strong> de você
              </p>
            </div>
          )}
        </div>

        {/* Botões */}
        <div className="acoes-cartao">
          <Button
            href={`/igrejas/${igreja.slug}`}
            variant="secondary"
            size="sm"
            icon={<Icon name="church" size={16} />}
          >
            Ver igreja
          </Button>

          {mapaUrl && (
            <Button
              href={mapaUrl}
              external
              size="sm"
              icon={<Icon name="mapPin" size={16} />}
              aria-label="Abrir localização da igreja no Google Maps"
            >
              Ver mapa
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
