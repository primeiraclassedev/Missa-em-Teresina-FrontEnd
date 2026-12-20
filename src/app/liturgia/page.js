import { Suspense } from "react";
import LiturgiaView from "@/components/liturgia/LiturgiaView";
import { getLiturgia } from "@/services/api";
import "./liturgia.css";
import "./share-buttons.css";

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
    canonical: "https://missaemteresina.com.br/liturgia/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Liturgia Diária - Missa em Teresina",
    description:
      "Confira as leituras do dia durante as celebrações; acompanhe o Evangelho, as orações e o salmo da liturgia diária em Teresina.",
    url: "https://missaemteresina.com.br/liturgia/",
    locale: "pt_BR",
    images: [
      {
        url: "https://missaemteresina.com.br/static/img/logo/liturgia1200x630.png",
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
    images: [
      "https://missaemteresina.com.br/static/img/logo/liturgia1200x630.png",
    ],
  },
};

async function LiturgiaConteudo({ searchParams }) {
  const params = await searchParams;
  const dataSelecionada = params?.data || null;

  const liturgia = await getLiturgia(dataSelecionada);

  if (!liturgia) {
    return (
      <div
        className="lp-container"
        style={{ padding: "80px 20px", textAlign: "center" }}
      >
        <h2>Liturgia não encontrada</h2>
        <p>
          Não foi possível carregar as leituras para a data selecionada. Tente
          novamente em instantes.
        </p>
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
        <div
          className="lp-container"
          style={{ padding: "80px 20px", textAlign: "center" }}
        >
          <p>Carregando Liturgia Diária...</p>
        </div>
      }
    >
      <LiturgiaConteudo searchParams={searchParams} />
    </Suspense>
  );
}