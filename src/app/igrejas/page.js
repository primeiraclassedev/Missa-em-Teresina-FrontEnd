import { Suspense } from "react";
import { getIgrejas } from "@/services/api";
import IgrejaCard from "@/components/igrejas/IgrejaCard";
import IgrejasBusca from "@/components/igrejas/IgrejasBusca";
import IgrejasPaginacao from "@/components/igrejas/IgrejasPaginacao";
import "./igrejas.css";

const ITENS_POR_PAGINA = 10;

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
    canonical: "https://missaemteresina.com.br/igrejas/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Igrejas em Teresina - Missa em Teresina",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    url: "https://missaemteresina.com.br/igrejas/",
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
    title: "Igrejas em Teresina - Missa em Teresina",
    description:
      "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    images: [
      "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
    ],
  },
};

function IgrejasFallback() {
  return (
    <div className="church-list-page">
      <section className="church-grid-section section-padding">
        <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
          <p>Carregando igrejas...</p>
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
              {results.map((igreja) => (
                <IgrejaCard key={igreja.id} igreja={igreja} />
              ))}
            </div>
          ) : (
            !erro && (
              <p style={{ textAlign: "center" }}>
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