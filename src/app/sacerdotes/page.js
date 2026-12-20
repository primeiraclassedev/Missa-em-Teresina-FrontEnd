import { Suspense } from "react";
import { getSacerdotes } from "@/services/api";
import SacerdoteCard from "@/components/sacerdotes/SacerdoteCard";
import SacerdotesBusca from "@/components/sacerdotes/SacerdotesBusca";
import SacerdotesPaginacao from "@/components/sacerdotes/SacerdotesPaginacao";
import "../igrejas/igrejas.css";

export const metadata = {
  title: "Sacerdotes em Teresina - Missa em Teresina",
  description:
    "Encontre a lista de Sacerdotes de Teresina, informações e confira as comunidades em que eles celebram.",
  keywords: [
    "sacerdotes em teresina",
    "padres de teresina",
    "lista de padres",
    "igrejas em teresina",
    "paróquias em teresina",
    "clero de teresina",
  ],
  alternates: {
    canonical: "https://missaemteresina.com.br/sacerdotes/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Sacerdotes em Teresina - Missa em Teresina",
    description:
      "Encontre a lista de Sacerdotes de Teresina, informações e confira as comunidades em que eles celebram.",
    url: "https://missaemteresina.com.br/sacerdotes/",
    locale: "pt_BR",
    images: [
      {
        url: "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Sacerdotes em Teresina - Missa em Teresina",
    description:
      "Encontre a lista de Sacerdotes de Teresina, informações e confira as comunidades em que eles celebram.",
    images: [
      "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
    ],
  },
};

function SacerdotesFallback() {
  return (
    <div className="church-list-page">
      <section className="church-grid-section section-padding">
        <div
          className="container"
          style={{ textAlign: "center", padding: "60px 0" }}
        >
          <p>Carregando sacerdotes...</p>
        </div>
      </section>
    </div>
  );
}

async function SacerdotesConteudo({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const q = typeof params?.q === "string" ? params.q : "";

  const {
    total_pages,
    current_page,
    next,
    previous,
    mensagem,
    results,
    erro,
  } = await getSacerdotes({ page, q });

  return (
    <div className="church-list-page">
      <SacerdotesBusca buscaInicial={q} />

      <section className="church-grid-section section-padding">
        <div className="container">
          {erro && (
            <div
              role="alert"
              style={{
                padding: "16px",
                marginBottom: "24px",
                borderRadius: "8px",
                backgroundColor: "#fce8e6",
                color: "#c5221f",
                textAlign: "center",
              }}
            >
              {erro}
            </div>
          )}

          {results.length > 0 ? (
            <div className="church-app-grid">
              {results.map((sacerdote) => (
                <SacerdoteCard key={sacerdote.id} sacerdote={sacerdote} />
              ))}
            </div>
          ) : (
            !erro && (
              <p style={{ textAlign: "center" }}>
                {mensagem || "Nenhum sacerdote encontrado para sua busca."}
              </p>
            )
          )}
        </div>
      </section>

      <SacerdotesPaginacao
        paginaAtual={current_page}
        totalPaginas={total_pages}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        q={q}
      />
    </div>
  );
}

export default function SacerdotesPage({ searchParams }) {
  return (
    <Suspense fallback={<SacerdotesFallback />}>
      <SacerdotesConteudo searchParams={searchParams} />
    </Suspense>
  );
}