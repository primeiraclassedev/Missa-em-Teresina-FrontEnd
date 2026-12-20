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

export default function CelebracaoCard({ celebracao, hojeIso }) {
  const igreja = celebracao?.igreja || {};
  const imagemInicial = resolverUrlImagem(igreja.imagem_url);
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
            <span aria-hidden="true">✦</span>
            <small>{igreja.nome || "Igreja"}</small>
          </div>
        )}

        <div className="etiquetas-imagem">
          <span className="etiqueta-categoria">
            {celebracao.categoria_display || celebracao.categoria}
          </span>
          {ehHoje && <span className="etiqueta-data">Hoje</span>}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="cartao-conteudo">
        <div className="horario-celebracao">
          <span className="horario-icone" aria-hidden="true">
            ◷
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
            <span aria-hidden="true">⌖</span>
            <p>
              {igreja.endereco}
              <br />
              {igreja.bairro}
              {igreja.cidade ? ` — ${igreja.cidade}` : ""}
            </p>
          </div>

          {distanciaFormatada && (
            <div className="informacao-item destaque-distancia">
              <span aria-hidden="true">➜</span>
              <p>
                Aproximadamente <strong>{distanciaFormatada}</strong> de você
              </p>
            </div>
          )}
        </div>

        {/* Botões */}
        <div className="acoes-cartao">
          <Link
            href={`/igrejas/${igreja.slug}`}
            className="botao-detalhes"
          >
            Ver igreja
          </Link>

          {mapaUrl && (
            <a
              href={mapaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="botao-mapa"
              aria-label="Abrir localização da igreja no Google Maps"
            >
              Ver mapa
            </a>
          )}
        </div>
      </div>
    </article>
  );
}