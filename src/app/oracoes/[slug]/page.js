import { notFound } from "next/navigation";
import { getOracaoPorSlug, getTodasOracoes, gerarResumo } from "@/services/oracoes";
import { siteUrl } from "@/config/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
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
      canonical: siteUrl(`/oracoes/${oracao.slug}/`),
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
    <div className="liturgia-page liturgia-page--oracao">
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
            <div className="lp-reading-text pre-line">
              {oracao.texto}
            </div>

            <div className="content-actions">
              <Button
                href="/oracoes/"
                variant="secondary"
                icon={<Icon name="chevronLeft" size={16} />}
              >
                Voltar para Orações
              </Button>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
