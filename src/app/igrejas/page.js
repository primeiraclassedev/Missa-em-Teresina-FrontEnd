import { Suspense } from "react";
import { getIgrejas } from "@/services/api";
import IgrejaCard from "@/components/igrejas/IgrejaCard";
import IgrejasBusca from "@/components/igrejas/IgrejasBusca";
import IgrejasPaginacao from "@/components/igrejas/IgrejasPaginacao";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "./igrejas.css";

const ITENS_POR_PAGINA = 10;
const URL_PAGINA = siteUrl("/igrejas/");

export const metadata = {
  title: "Igrejas em Teresina - Missa em Teresina",
  description:
    "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
  keywords: [
    "missa em teresina",
    "horários de missa",
    "igrejas em teresina",
    "celebração católica",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Igrejas em Teresina - Missa em Teresina",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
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
    title: "Igrejas em Teresina - Missa em Teresina",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    images: [IMAGEM_OG_PADRAO],
  },
};

function IgrejasFallback() {
  return (
    <div className="church-list-page">
      <section className="church-grid-section section-padding">
        <div className="container">
          <p className="loading-state">Carregando igrejas...</p>
        </div>
      </section>
    </div>
  );
}

async function IgrejasConteudo({ searchParams }) {
  const params = await searchParams;

  const page = Math.max(1, Number(params?.page) || 1);
  const search = typeof params?.search === "string" ? params.search : "";

  const latParam = params?.lat != null ? Number(params.lat) : null;
  const lonParam = params?.lon != null ? Number(params.lon) : null;
  const temLocalizacao =
    latParam !== null &&
    lonParam !== null &&
    Number.isFinite(latParam) &&
    Number.isFinite(lonParam);

  const { count, next, previous, results, erro } = await getIgrejas({
    page,
    search,
    latitude: temLocalizacao ? latParam : null,
    longitude: temLocalizacao ? lonParam : null,
  });

  const totalPaginas = Math.max(1, Math.ceil(count / ITENS_POR_PAGINA));

  return (
    <div className="church-list-page">
      <IgrejasBusca searchInicial={search} temLocalizacao={temLocalizacao} />

      <section className="church-grid-section section-padding">
        <div className="container">
          {erro && (
            <div role="alert" className="form-alert alert-error">
              {erro}
            </div>
          )}

          {results.length > 0 ? (
            <div className="church-app-grid">
              {results.map((igreja) => (
                <IgrejaCard key={igreja.id} igreja={igreja} />
              ))}
            </div>
          ) : (
            !erro && (
              <p className="empty-state">
                Nenhuma igreja encontrada para sua busca.
              </p>
            )
          )}
        </div>
      </section>

      <IgrejasPaginacao
        paginaAtual={page}
        totalPaginas={totalPaginas}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        search={search}
        lat={temLocalizacao ? latParam : null}
        lon={temLocalizacao ? lonParam : null}
      />
    </div>
  );
}

export default function IgrejasPage({ searchParams }) {
  return (
    <Suspense fallback={<IgrejasFallback />}>
      <IgrejasConteudo searchParams={searchParams} />
    </Suspense>
  );
}