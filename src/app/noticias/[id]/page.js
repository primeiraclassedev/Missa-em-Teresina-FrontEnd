import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getNoticiaPorId, limparHtml, truncarTexto } from "@/services/api";
import "./detalhe_noticia.css";

const DESCRICAO_PADRAO =
  "Confira as últimas notícias da Arquidiocese de Teresina, informações sobre eventos, celebrações e atividades da comunidade católica.";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const noticia = await getNoticiaPorId(id);

  if (!noticia) {
    return {
      title: "Notícia não encontrada - Missa em Teresina",
      description: DESCRICAO_PADRAO,
      robots: { index: false, follow: true },
    };
  }

  const tituloLimpo = limparHtml(noticia.titulo);
  const resumoLimpo = limparHtml(noticia.resumo);
  const seoDescription = resumoLimpo
    ? truncarTexto(resumoLimpo, 160)
    : DESCRICAO_PADRAO;
  const canonicalUrl = `https://missaemteresina.com.br/noticias/${noticia.id}/`;
  const imagemOg =
    noticia.imagem ||
    "https://missaemteresina.com.br/img/logo/logo_1200x630.png";

  return {
    title: `${tituloLimpo} - Missa em Teresina`,
    description: seoDescription,
    keywords: [
      "notícia em Teresina",
      "padres de Teresina",
      "igrejas em Teresina",
      "paróquias em Teresina",
      "clero de Teresina",
      "Arquidiocese de Teresina",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      siteName: "Missa em Teresina",
      title: `${tituloLimpo} - Missa em Teresina`,
      description: seoDescription,
      url: canonicalUrl,
      locale: "pt_BR",
      images: [
        {
          url: imagemOg,
          width: 1200,
          height: 630,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@missaemteresina",
      title: `${tituloLimpo} - Missa em Teresina`,
      description: seoDescription,
      images: [imagemOg],
    },
  };
}

function NoticiaFallback() {
  return (
    <div className="news-detail-page">
      <div
        className="np-container np-container--narrow"
        style={{ padding: "60px 0", textAlign: "center" }}
      >
        <p>Carregando notícia...</p>
      </div>
    </div>
  );
}

async function NoticiaConteudo({ params }) {
  const { id } = await params;
  const noticia = await getNoticiaPorId(id);

  if (!noticia) {
    notFound();
  }

  return (
    <div className="news-detail-page">
      {/* HERO DE NOTÍCIA (CABEÇALHO) */}
      <header className="np-hero">
        <div className="np-container np-container--narrow">
          <div className="np-hero-meta">
            {noticia.dataExtenso && (
              <time className="np-date" dateTime={noticia.dataDateTime}>
                {noticia.dataExtenso}
              </time>
            )}
            <span className="np-category">Arquidiocese de Teresina</span>
          </div>
          <h1 className="np-title">{noticia.titulo}</h1>

          <div className="np-share-hint">
            <div className="np-divider"></div>
          </div>
        </div>
      </header>

      {/* ARTIGO CENTRALIZADO */}
      <div className="np-container np-container--narrow">
        <article className="np-content-wrapper">
          {noticia.imagem && (
            <figure className="np-featured-figure">
              <img
                src={noticia.imagem}
                alt={noticia.titulo}
                className="np-featured-image"
              />
            </figure>
          )}

          {/* CONTEÚDO DINÂMICO (WP CONTENT) */}
          <div
            className="np-article-body"
            dangerouslySetInnerHTML={{ __html: noticia.conteudo }}
          />

          {noticia.linkOriginal && (
            <footer className="np-article-footer">
              <div className="np-divider"></div>
              <p>
                Fonte original:{" "}
                <a
                  href={noticia.linkOriginal}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Portal da Arquidiocese de Teresina
                </a>
              </p>
            </footer>
          )}
        </article>
      </div>
    </div>
  );
}

export default function DetalheNoticiaPage({ params }) {
  return (
    <Suspense fallback={<NoticiaFallback />}>
      <NoticiaConteudo params={params} />
    </Suspense>
  );
}