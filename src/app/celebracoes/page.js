import { Suspense } from "react";
import { getCelebracoes } from "@/services/api";
import CelebracoesFiltros from "@/components/celebracoes/CelebracoesFiltros";
import CelebracaoCard from "@/components/celebracoes/CelebracaoCard";
import CelebracoesPaginacao from "@/components/celebracoes/CelebracoesPaginacao";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "./lista_celebracoes.css";

const URL_PAGINA = siteUrl("/celebracoes/");

export const metadata = {
  title: "Celebrações - Missa em Teresina",
  description:
    "Confira as próximas celebrações nas igrejas de Teresina; tem filtragem por dia, bairro, horário e categoria.",
  keywords: [
    "arquidiocese de teresina",
    "missas em teresina",
    "confissões em teresina",
    "novenas em teresina",
    "adoração em teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Celebrações - Missa em Teresina",
    description:
      "Confira as próximas celebrações nas igrejas de Teresina; tem filtragem por dia, bairro, horário e categoria.",
    url: URL_PAGINA,
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG_PADRAO,
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Celebrações - Missa em Teresina",
    description:
      "Confira as próximas celebrações nas igrejas de Teresina; tem filtragem por dia, bairro, horário e categoria.",
    images: [IMAGEM_OG_PADRAO],
  },
};

function CelebracoesFallback() {
  return (
    <div className="pagina-celebracoes">
      <div className="container-celebracoes">
        <p className="loading-state">Carregando celebrações...</p>
      </div>
    </div>
  );
}

async function CelebracoesConteudo({ searchParams }) {
  const params = await searchParams;

  const page = Math.max(1, Number(params?.page) || 1);
  const dia = typeof params?.dia === "string" ? params.dia : "";
  const categoria =
    typeof params?.categoria === "string" ? params.categoria : "";
  const bairro = typeof params?.bairro === "string" ? params.bairro : "";
  const horario_inicio =
    typeof params?.horario_inicio === "string" ? params.horario_inicio : "";

  const latParam = params?.lat != null ? Number(params.lat) : null;
  const lngParam = params?.lng != null ? Number(params.lng) : null;
  const temLocalizacao =
    latParam !== null &&
    lngParam !== null &&
    Number.isFinite(latParam) &&
    Number.isFinite(lngParam);

  const {
    count,
    total_pages,
    current_page,
    next,
    previous,
    filtros_aplicados,
    opcoes_filtros,
    results,
    erro,
  } = await getCelebracoes({
    page,
    dia,
    categoria,
    bairro,
    horario_inicio,
    lat: temLocalizacao ? latParam : null,
    lng: temLocalizacao ? lngParam : null,
  });

  const resumoLabel =
    count === 1 ? "celebração encontrada" : "celebrações encontradas";

  return (
    <div className="pagina-celebracoes">
      {/* CABEÇALHO */}
      <section className="cabecalho-celebracoes">
        <div className="container-celebracoes">
          <div className="cabecalho-conteudo">
            <div>
              <span className="cabecalho-etiqueta">Horários das igrejas</span>
              <h1>Encontre uma celebração</h1>
              <p>
                Consulte missas, celebrações da Palavra, adorações, confissões e
                outros eventos realizados pelas igrejas.
              </p>
            </div>
            <div className="cabecalho-resumo">
              <strong>{count}</strong>
              <span>{resumoLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-celebracoes">
        <CelebracoesFiltros
          filtrosAplicados={filtros_aplicados}
          opcoesFiltros={opcoes_filtros}
        />

        {/* TÍTULO DOS RESULTADOS */}
        <section className="cabecalho-resultados">
          <div>
            <span>Programação</span>
            <h2>Próximas celebrações</h2>
          </div>

          <div className="ordenacao-atual">
            {filtros_aplicados?.possui_localizacao
              ? "Ordenadas por data, horário e proximidade"
              : "Ordenadas por horário e igreja"}
          </div>
        </section>

        {erro && (
          <div role="alert" className="form-alert alert-error">
            {erro}
          </div>
        )}

        {/* LISTAGEM */}
        {results.length > 0 ? (
          <section className="grade-celebracoes">
            {results.map((celebracao) => (
              <CelebracaoCard
                key={`${celebracao.id}-${celebracao.proxima_data_iso || ""}`}
                celebracao={celebracao}
                hojeIso={filtros_aplicados?.hoje}
              />
            ))}
          </section>
        ) : (
          !erro && (
            <p className="empty-state">
              Nenhuma celebração encontrada para os filtros selecionados.
            </p>
          )
        )}
      </div>

      <CelebracoesPaginacao
        paginaAtual={current_page}
        totalPaginas={total_pages}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        filtros={filtros_aplicados}
      />
    </div>
  );
}

export default function CelebracoesPage({ searchParams }) {
  return (
    <Suspense fallback={<CelebracoesFallback />}>
      <CelebracoesConteudo searchParams={searchParams} />
    </Suspense>
  );
}