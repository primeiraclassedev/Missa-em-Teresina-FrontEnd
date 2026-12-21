import { getUltimasNoticias } from "@/services/api";
import NoticiaCard from "@/components/noticias/NoticiaCard";
import { siteUrl, WP_SITE_URL, IMAGEM_OG_PADRAO } from "@/config/site";
import "./igrejas.css";
import "./noticias.css";

const URL_PAGINA = siteUrl("/noticias/");

export const metadata = {
  title: "Notícias da Arquidiocese - Missa em Teresina",
  description:
    "Confira as últimas notícias da Arquidiocese de Teresina, informações sobre eventos, celebrações e atividades da comunidade católica.",
  keywords: [
    "arquidiocese de teresina",
    "noticias",
    "igreja em teresina",
    "paróquias em teresina",
    "clero de teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  // Notícias republicadas da Arquidiocese: fora do índice, links seguidos.
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Notícias da Arquidiocese - Missa em Teresina",
    description:
      "Confira as últimas notícias da Arquidiocese de Teresina, informações sobre eventos, celebrações e atividades da comunidade católica.",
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
    title: "Notícias da Arquidiocese - Missa em Teresina",
    description:
      "Confira as últimas notícias da Arquidiocese de Teresina, informações sobre eventos, celebrações e atividades da comunidade católica.",
    images: [IMAGEM_OG_PADRAO],
  },
};

export default async function NoticiasPage() {
  const { noticias, erro } = await getUltimasNoticias(12);

  return (
    <div className="church-list-page">
      {/* HEADER */}
      <section className="search-section">
        <div className="container">
          <div className="search-header">
            <h1>Notícias da Arquidiocese</h1>
            <p>
              As últimas notícias da Igreja Católica em Teresina; Confira as
              últimas publicações produzidas pela Pascom da Arquidiocese.
            </p>
          </div>
        </div>
      </section>

      <section className="church-grid-section section-padding">
        <div className="container">
          {erro && (
            <div role="alert" className="form-alert alert-error">
              {erro}
            </div>
          )}

          {/* GRID DE NOTÍCIAS */}
          {noticias.length > 0 ? (
            <div className="church-app-grid">
              {noticias.map((noticia) => (
                <NoticiaCard key={noticia.id} noticia={noticia} />
              ))}
            </div>
          ) : (
            !erro && (
              <p className="empty-state">
                Nenhuma notícia encontrada no momento.
              </p>
            )
          )}

          {/* CTA PARA O SITE DA ARQUIDIOCESE */}
          <div className="more-news-action">
            <a
              href={`${WP_SITE_URL}/category/noticias/`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-archive"
            >
              Ver mais notícias no site da Arquidiocese
              <i className="fas fa-external-link-alt" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}