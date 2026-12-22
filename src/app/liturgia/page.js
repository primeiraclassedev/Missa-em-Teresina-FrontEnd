import { Suspense } from "react";
import LiturgiaView from "@/components/liturgia/LiturgiaView";
import { getLiturgia } from "@/services/api";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import { siteUrl, mediaUrl } from "@/config/site";
import "./liturgia.css";

const URL_PAGINA = siteUrl("/liturgia/");
const IMAGEM_OG = mediaUrl("/img/logo/liturgia1200x630.png");

export const metadata = {
  title: "Liturgia diária de hoje: leituras, salmo e Evangelho | Missa em Teresina",
  description:
    "Liturgia de hoje completa: primeira leitura, salmo responsorial e Evangelho do dia, para acompanhar a missa em Teresina ou rezar em casa.",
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
    title: "Liturgia diária de hoje: leituras, salmo e Evangelho | Missa em Teresina",
    description:
      "Liturgia de hoje completa: primeira leitura, salmo responsorial e Evangelho do dia, para acompanhar a missa em Teresina ou rezar em casa.",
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
    title: "Liturgia diária de hoje: leituras, salmo e Evangelho | Missa em Teresina",
    description:
      "Liturgia de hoje completa: primeira leitura, salmo responsorial e Evangelho do dia, para acompanhar a missa em Teresina ou rezar em casa.",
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
        <EmptyState
          icon={<Icon name="book" size={28} />}
          title="Liturgia não encontrada"
          description="Não foi possível carregar as leituras para a data selecionada. Tente novamente em instantes ou consulte a liturgia de hoje."
          action="Ver liturgia de hoje"
          actionHref="/liturgia/"
        />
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

function LiturgiaFallback() {
  return (
    <div className="liturgia-page liturgia-page--liturgia" role="status" aria-live="polite" aria-label="Carregando liturgia diária">
      <section className="lp-hero">
        <div className="lp-container">
          <div
            style={{
              maxWidth: 560,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Skeleton height="0.9rem" width="35%" />
            <Skeleton height="2.5rem" width="75%" />
            <Skeleton height="2rem" width="180px" radius="999px" />
          </div>
        </div>
      </section>
      <div className="lp-container lp-main-grid">
        <div className="lp-content-column">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="lp-reading-section">
              <Skeleton height="0.7rem" width="22%" />
              <div style={{ height: 12 }} />
              <Skeleton height="1.6rem" width="65%" />
              <div style={{ height: 16 }} />
              <SkeletonText lines={4} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LiturgiaPage({ searchParams }) {
  return (
    <Suspense fallback={<LiturgiaFallback />}>
      <LiturgiaConteudo searchParams={searchParams} />
    </Suspense>
  );
}
