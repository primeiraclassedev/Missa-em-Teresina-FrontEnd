import Link from "next/link";
import { notFound } from "next/navigation";
import { getOracaoPorSlug, getTodasOracoes, gerarResumo } from "@/services/oracoes";
import "../oracoes.css";

export function generateStaticParams() {
  return getTodasOracoes().map((oracao) => ({
    slug: oracao.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const oracao = getOracaoPorSlug(slug);

  if (!oracao) {
    return { title: "Oração não encontrada - Missa em Teresina" };
  }

  return {
    title: `${oracao.titulo} - Orações - Missa em Teresina`,
    description: gerarResumo(oracao.texto, 155),
    alternates: {
      canonical: `https://missaemteresina.com.br/oracoes/${oracao.slug}/`,
    },
  };
}

export default async function OracaoDetalhePage({ params }) {
  const { slug } = await params;
  const oracao = getOracaoPorSlug(slug);

  if (!oracao) {
    notFound();
  }

  return (
    <div className="liturgia-page">
      <section className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-content">
            <span className="lp-tagline">{oracao.categoria}</span>
            <h1 className="lp-hero-title">{oracao.titulo}</h1>
          </div>
        </div>
      </section>

      <div className="lp-container lp-main-grid">
        <article className="lp-content-column">
          <section className="lp-reading-section">
            <div
              className="lp-reading-text"
              style={{ whiteSpace: "pre-line" }}
            >
              {oracao.texto}
            </div>

            <div style={{ marginTop: "32px" }}>
              <Link href="/oracoes" className="lp-btn-rezar">
                <i className="fas fa-chevron-left" /> Voltar para Orações
              </Link>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}