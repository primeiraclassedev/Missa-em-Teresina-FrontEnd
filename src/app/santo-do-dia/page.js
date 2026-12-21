import { Suspense } from "react";
import SantoDoDia from "@/components/santo/SantoDoDia";
import { getSantoDoDia } from "@/services/api";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import { siteUrl, mediaUrl } from "@/config/site";
import "./santo_do_dia.css";

const URL_PAGINA = siteUrl("/santo-do-dia/");
const IMAGEM_OG = mediaUrl("/img/logo/santo1200x630.png");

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
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Santo do Dia - Missa em Teresina",
    description:
      "Descubra o Santo do Dia e acompanhe as celebrações católicas em Teresina. Encontre informações sobre a vida dos santos e suas festividades.",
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
    title: "Santo do Dia - Missa em Teresina",
    description:
      "Descubra o Santo do Dia e acompanhe as celebrações católicas em Teresina. Encontre informações sobre a vida dos santos e suas festividades.",
    images: [IMAGEM_OG],
  },
};

async function SantoConteudo({ searchParams }) {
  const params = await searchParams;
  const dataSelecionada = params?.data || null;

  const santo = await getSantoDoDia(dataSelecionada);

  if (!santo) {
    return (
      <div className="lp-container">
        <EmptyState
          icon={<Icon name="shield" size={28} />}
          title="Santo do dia não encontrado"
          description="Não foi possível carregar as informações para a data selecionada. Tente outra data ou volte para o santo de hoje."
          action="Ver santo de hoje"
          actionHref="/santo-do-dia/"
        />
      </div>
    );
  }

  return <SantoDoDia santo={santo} />;
}

function SantoFallback() {
  return (
    <div
      className="liturgia-page liturgia-page--santo"
      role="status"
      aria-live="polite"
      aria-label="Carregando santo do dia"
    >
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
            <Skeleton height="2.5rem" width="70%" />
          </div>
        </div>
      </section>
      <div className="lp-container lp-main-grid">
        <div className="lp-content-column">
          <div className="lp-reading-section">
            <Skeleton height="220px" radius="var(--radius-xl)" />
            <div style={{ height: 20 }} />
            <SkeletonText lines={5} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SantoDoDiaPage({ searchParams }) {
  return (
    <Suspense fallback={<SantoFallback />}>
      <SantoConteudo searchParams={searchParams} />
    </Suspense>
  );
}
