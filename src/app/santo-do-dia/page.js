import { Suspense } from "react";
import SantoDoDia from "@/components/santo/SantoDoDia";
import { getSantoDoDia } from "@/services/api";
import "./santo_do_dia.css";
import "./share-buttons.css";

export const metadata = {
  title: "Santo do Dia - Missa em Teresina",
  description:
    "Descubra o Santo do Dia e acompanhe as celebrações católicas em Teresina. Encontre informações sobre a vida dos santos e suas festividades.",
  keywords: [
    "santo do dia",
    "santos católicos",
    "santo de hoje",
    "santa do dia",
    "santos de hoje",
  ],
  alternates: {
    canonical: "https://missaemteresina.com.br/santo-do-dia/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Santo do Dia - Missa em Teresina",
    description:
      "Descubra o Santo do Dia e acompanhe as celebrações católicas em Teresina. Encontre informações sobre a vida dos santos e suas festividades.",
    url: "https://missaemteresina.com.br/santo-do-dia/",
    locale: "pt_BR",
    images: [
      {
        url: "https://missaemteresina.com.br/static/img/logo/santo1200x630.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Santo do Dia - Missa em Teresina",
    description:
      "Descubra o Santo do Dia e acompanhe as celebrações católicas em Teresina. Encontre informações sobre a vida dos santos e suas festividades.",
    images: [
      "https://missaemteresina.com.br/static/img/logo/santo1200x630.png",
    ],
  },
};

async function SantoConteudo({ searchParams }) {
  const params = await searchParams;
  const dataSelecionada = params?.data || null;

  const santo = await getSantoDoDia(dataSelecionada);

  if (!santo) {
    return (
      <div className="lp-container" style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>Santo do dia não encontrado</h2>
        <p>Não foi possível carregar as informações para a data selecionada.</p>
      </div>
    );
  }

  return <SantoDoDia santo={santo} />;
}

export default function SantoDoDiaPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="lp-container" style={{ padding: "80px 20px", textAlign: "center" }}>
          <p>Carregando Santo do Dia...</p>
        </div>
      }
    >
      <SantoConteudo searchParams={searchParams} />
    </Suspense>
  );
}