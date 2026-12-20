import { Suspense } from "react";
import OracoesLista from "@/components/oracoes/OracoesLista";
import OracoesFiltro from "@/components/oracoes/OracoesFiltro";
import {
  getCategoriasOracoes,
  getOracoesPaginadas,
} from "@/services/oracoes";
import "./oracoes.css";

export const metadata = {
  title: "Orações - Missa em Teresina",
  description:
    "Encontre orações diárias, preces e reflexões católicas em Teresina. Acesse nossa coleção de orações para momentos de fé e devoção.",
  keywords: [
    "orações",
    "preces",
    "reflexões católicas",
    "missa em teresina",
    "igrejas em teresina",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: "https://missaemteresina.com.br/oracoes/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Orações - Missa em Teresina",
    description:
      "Encontre orações diárias, preces e reflexões católicas em Teresina. Acesse nossa coleção de orações para momentos de fé e devoção.",
    url: "https://missaemteresina.com.br/oracoes/",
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
    title: "Orações - Missa em Teresina",
    description:
      "Encontre orações diárias, preces e reflexões católicas em Teresina. Acesse nossa coleção de orações para momentos de fé e devoção.",
    images: [
      "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
    ],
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

export default function OracoesPage({ searchParams }) {
  return (
    <div className="liturgia-page">
      {/* SECTION HERO */}
      <section className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-content">
            <span className="lp-tagline">Devocionário</span>
            <h1 className="lp-hero-title">Orações</h1>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div
            className="lp-container"
            style={{ padding: "80px 20px", textAlign: "center" }}
          >
            <p>Carregando orações...</p>
          </div>
        }
      >
        <OracoesConteudo searchParams={searchParams} />
      </Suspense>
    </div>
  );
}