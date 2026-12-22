import { Suspense } from "react";
import OracoesLista from "@/components/oracoes/OracoesLista";
import OracoesFiltro from "@/components/oracoes/OracoesFiltro";
import {
  getCategoriasOracoes,
  getOracoesPaginadas,
} from "@/services/oracoes";
import { Skeleton, SkeletonCard } from "@/components/ui/Skeleton";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "./oracoes.css";

const URL_PAGINA = siteUrl("/oracoes/");

export const metadata = {
  title: "Orações católicas para rezar todos os dias | Missa em Teresina",
  description:
    "Mais de 110 orações católicas: jaculatórias, orações de comunhão, ao Espírito Santo e a Nossa Senhora, para rezar em casa ou antes da missa.",
  keywords: [
    "orações",
    "preces",
    "reflexões católicas",
    "missa em teresina",
    "igrejas em teresina",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Orações católicas para rezar todos os dias | Missa em Teresina",
    description:
      "Mais de 110 orações católicas: jaculatórias, orações de comunhão, ao Espírito Santo e a Nossa Senhora, para rezar em casa ou antes da missa.",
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
    title: "Orações católicas para rezar todos os dias | Missa em Teresina",
    description:
      "Mais de 110 orações católicas: jaculatórias, orações de comunhão, ao Espírito Santo e a Nossa Senhora, para rezar em casa ou antes da missa.",
    images: [IMAGEM_OG_PADRAO],
  },
};

async function OracoesConteudo({ searchParams }) {
  const params = await searchParams;
  const categoriaSelecionada = params?.categoria || "";
  const page = Number(params?.page) || 1;

  const categorias = getCategoriasOracoes();
  const { itens, paginaAtual, totalPaginas } = getOracoesPaginadas({
    categoria: categoriaSelecionada,
    page,
  });

  return (
    <div className="lp-container lp-main-grid">
      <OracoesLista
        itens={itens}
        paginaAtual={paginaAtual}
        totalPaginas={totalPaginas}
        categoriaSelecionada={categoriaSelecionada}
      />

      <OracoesFiltro
        categorias={categorias}
        categoriaSelecionada={categoriaSelecionada}
      />
    </div>
  );
}

function OracoesFallback() {
  return (
    <div
      className="lp-container lp-main-grid"
      role="status"
      aria-live="polite"
      aria-label="Carregando orações"
    >
      <div className="lp-content-column">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="lp-prayer-card">
            <Skeleton height="0.7rem" width="24%" />
            <div style={{ height: 12 }} />
            <Skeleton height="1.8rem" width="70%" />
            <div style={{ height: 12 }} />
            <Skeleton height="0.9rem" width="95%" />
            <div style={{ height: 8 }} />
            <Skeleton height="0.9rem" width="80%" />
            <div style={{ height: 20 }} />
            <Skeleton height="2.25rem" width="140px" radius="var(--radius-md)" />
          </div>
        ))}
      </div>
      <aside className="lp-sidebar" aria-hidden="true">
        <SkeletonCard />
      </aside>
    </div>
  );
}

export default function OracoesPage({ searchParams }) {
  return (
    <div className="liturgia-page liturgia-page--oracoes">
      {/* SECTION HERO */}
      <section className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-content">
            <span className="lp-tagline">Devocionário</span>
            <h1 className="lp-hero-title">Orações</h1>
          </div>
        </div>
      </section>

      <Suspense fallback={<OracoesFallback />}>
        <OracoesConteudo searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
