import { Suspense } from "react";
import LiturgiaView from "@/components/liturgia/LiturgiaView";
import { getLiturgia } from "@/services/api";
import { siteUrl, mediaUrl } from "@/config/site";
import "./liturgia.css";
import "./share-buttons.css";

const URL_PAGINA = siteUrl("/liturgia/");
const IMAGEM_OG = mediaUrl("/img/logo/liturgia1200x630.png");

export const metadata = {
  title: "Liturgia Diária - Missa em Teresina",
  description:
    "Confira as leituras do dia durante as celebrações; acompanhe o Evangelho, as orações e o salmo da liturgia diária em Teresina.",
  keywords: [
    "liturgia do dia",
    "liturgia diária",
    "salmo do dia",
    "evangelho do dia",
    "leitura das missas",
    "leitura missa",
    "folheto missa",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Liturgia Diária - Missa em Teresina",
    description:
      "Confira as leituras do dia durante as celebrações; acompanhe o Evangelho, as orações e o salmo da liturgia diária em Teresina.",
    url: URL_PAGINA,
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG,
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Liturgia Diária - Missa em Teresina",
    description:
      "Confira as leituras do dia durante as celebrações; acompanhe o Evangelho, as orações e o salmo da liturgia diária em Teresina.",
    images: [IMAGEM_OG],
  },
};

async function LiturgiaConteudo({ searchParams }) {
  const params = await searchParams;
  const dataSelecionada = params?.data || null;

  const liturgia = await getLiturgia(dataSelecionada);

  if (!liturgia) {
    return (
      <div className="lp-container">
        <div className="empty-state">
          <h2>Liturgia não encontrada</h2>
          <p>
            Não foi possível carregar as leituras para a data selecionada. Tente
            novamente em instantes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <LiturgiaView
      liturgia={liturgia}
      dataSelecionada={dataSelecionada}
    />
  );
}

export default function LiturgiaPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="lp-container">
          <p className="loading-state">Carregando liturgia diária...</p>
        </div>
      }
    >
      <LiturgiaConteudo searchParams={searchParams} />
    </Suspense>
  );
}