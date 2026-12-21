import { getUltimasNoticias } from "@/services/api";
import NoticiaCard from "@/components/noticias/NoticiaCard";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import { siteUrl, WP_SITE_URL, IMAGEM_OG_PADRAO } from "@/config/site";
import "../igrejas/igrejas.css";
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
          {erro && <Alert variant="error">{erro}</Alert>}

          {/* GRID DE NOTÍCIAS */}
          {noticias.length > 0 ? (
            <div className="church-app-grid">
              {noticias.map((noticia) => (
                <NoticiaCard key={noticia.id} noticia={noticia} />
              ))}
            </div>
          ) : (
            !erro && (
              <EmptyState
                icon={<Icon name="book" size={28} />}
                title="Nenhuma notícia encontrada"
                description="Não há notícias publicadas no momento. Enquanto isso, você pode acompanhar as notícias direto no portal da Arquidiocese."
                action="Ver no portal da Arquidiocese"
                actionHref={`${WP_SITE_URL}/category/noticias/`}
              />
            )
          )}

          {/* CTA PARA O SITE DA ARQUIDIOCESE */}
          <div className="more-news-action">
            <Button
              href={`${WP_SITE_URL}/category/noticias/`}
              external
              iconRight={<Icon name="externalLink" size={16} />}
            >
              Ver mais notícias no site da Arquidiocese
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
