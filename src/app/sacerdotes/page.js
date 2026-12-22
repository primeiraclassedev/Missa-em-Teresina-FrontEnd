import { Suspense } from "react";
import { getSacerdotes } from "@/services/api";
import SacerdoteCard from "@/components/sacerdotes/SacerdoteCard";
import SacerdotesBusca from "@/components/sacerdotes/SacerdotesBusca";
import SacerdotesPaginacao from "@/components/sacerdotes/SacerdotesPaginacao";
import SkeletonPage from "@/components/ui/SkeletonPage";
import Alert from "@/components/ui/Alert";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "../igrejas/igrejas.css";

export const metadata = {
  title: "Padres e sacerdotes de Teresina: onde celebram | Missa em Teresina",
  description:
    "Lista de padres e sacerdotes da Arquidiocese de Teresina, com as paróquias e comunidades onde cada um celebra missa.",
  keywords: [
    "sacerdotes em teresina",
    "padres de teresina",
    "lista de padres",
    "igrejas em teresina",
    "paróquias em teresina",
    "clero de teresina",
  ],
  alternates: {
    canonical: siteUrl("/sacerdotes/"),
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Padres e sacerdotes de Teresina: onde celebram | Missa em Teresina",
    description:
      "Lista de padres e sacerdotes da Arquidiocese de Teresina, com as paróquias e comunidades onde cada um celebra missa.",
    url: siteUrl("/sacerdotes/"),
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
    title: "Padres e sacerdotes de Teresina: onde celebram | Missa em Teresina",
    description:
      "Lista de padres e sacerdotes da Arquidiocese de Teresina, com as paróquias e comunidades onde cada um celebra missa.",
    images: [IMAGEM_OG_PADRAO],
  },
};

async function SacerdotesConteudo({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const q = typeof params?.q === "string" ? params.q : "";

  const {
    total_pages,
    current_page,
    next,
    previous,
    mensagem,
    results,
    erro,
  } = await getSacerdotes({ page, q });

  return (
    <div className="church-list-page">
      <SacerdotesBusca key={q} buscaInicial={q} />

      <section className="church-grid-section section-padding">
        <div className="container">
          {erro && <Alert variant="error">{erro}</Alert>}

          {results.length > 0 ? (
            <div className="church-app-grid">
              {results.map((sacerdote) => (
                <SacerdoteCard key={sacerdote.id} sacerdote={sacerdote} />
              ))}
            </div>
          ) : (
            !erro && (
              <EmptyState
                icon={<Icon name="user" size={30} />}
                title="Nenhum sacerdote encontrado"
                description={
                  mensagem || "Nenhum sacerdote encontrado para sua busca."
                }
                action={q ? "Limpar busca" : "Ver igrejas"}
                actionHref={q ? "/sacerdotes/" : "/igrejas/"}
                secondaryAction={q ? "Ver igrejas" : "Voltar ao início"}
                secondaryHref={q ? "/igrejas/" : "/"}
              />
            )
          )}
        </div>
      </section>

      <SacerdotesPaginacao
        paginaAtual={current_page}
        totalPaginas={total_pages}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        q={q}
      />
    </div>
  );
}

export default function SacerdotesPage({ searchParams }) {
  return (
    <Suspense
      fallback={<SkeletonPage count={6} label="Carregando sacerdotes" />}
    >
      <SacerdotesConteudo searchParams={searchParams} />
    </Suspense>
  );
}
