import { Suspense } from "react";
import { getIgrejas } from "@/services/api";
import IgrejaCard from "@/components/igrejas/IgrejaCard";
import IgrejasBusca from "@/components/igrejas/IgrejasBusca";
import IgrejasPaginacao from "@/components/igrejas/IgrejasPaginacao";
import SkeletonPage from "@/components/ui/SkeletonPage";
import Alert from "@/components/ui/Alert";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "./igrejas.css";

const ITENS_POR_PAGINA = 10;
const URL_PAGINA = siteUrl("/igrejas/");

export const metadata = {
  title: "Igrejas católicas em Teresina: endereços e horários de missa | Missa em Teresina",
  description:
    "Mais de 240 igrejas, paróquias e capelas católicas em Teresina (PI) com endereço, bairro, telefone e horários de missa. Encontre a igreja mais perto de você.",
  keywords: [
    "missa em teresina",
    "horários de missa",
    "igrejas em teresina",
    "celebração católica",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Igrejas católicas em Teresina: endereços e horários de missa | Missa em Teresina",
    description:
      "Mais de 240 igrejas, paróquias e capelas católicas em Teresina (PI) com endereço, bairro, telefone e horários de missa. Encontre a igreja mais perto de você.",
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
    title: "Igrejas católicas em Teresina: endereços e horários de missa | Missa em Teresina",
    description:
      "Mais de 240 igrejas, paróquias e capelas católicas em Teresina (PI) com endereço, bairro, telefone e horários de missa. Encontre a igreja mais perto de você.",
    images: [IMAGEM_OG_PADRAO],
  },
};

async function IgrejasConteudo({ searchParams }) {
  const params = await searchParams;

  const page = Math.max(1, Number(params?.page) || 1);
  const search = typeof params?.search === "string" ? params.search : "";

  const latParam = params?.lat != null ? Number(params.lat) : null;
  const lonParam = params?.lon != null ? Number(params.lon) : null;
  const temLocalizacao =
    latParam !== null &&
    lonParam !== null &&
    Number.isFinite(latParam) &&
    Number.isFinite(lonParam);

  const { count, next, previous, results, erro } = await getIgrejas({
    page,
    search,
    latitude: temLocalizacao ? latParam : null,
    longitude: temLocalizacao ? lonParam : null,
  });

  const totalPaginas = Math.max(1, Math.ceil(count / ITENS_POR_PAGINA));

  return (
    <div className="church-list-page">
      <IgrejasBusca
        key={search}
        searchInicial={search}
        temLocalizacao={temLocalizacao}
      />

      <section className="church-grid-section section-padding">
        <div className="container">
          {erro && <Alert variant="error">{erro}</Alert>}

          {results.length > 0 ? (
            <div className="church-app-grid">
              {results.map((igreja) => (
                <IgrejaCard key={igreja.id} igreja={igreja} />
              ))}
            </div>
          ) : (
            !erro && (
              <EmptyState
                icon={<Icon name="church" size={30} />}
                title="Nenhuma igreja encontrada"
                description={
                  search
                    ? `Não encontramos igrejas para a busca "${search}". Tente outro nome ou bairro, ou limpe a busca.`
                    : "Nenhuma igreja encontrada para sua busca."
                }
                action={search ? "Limpar busca" : "Ver celebrações"}
                actionHref={search ? "/igrejas/" : "/celebracoes/"}
                secondaryAction={search ? "Ver celebrações" : "Voltar ao início"}
                secondaryHref={search ? "/celebracoes/" : "/"}
              />
            )
          )}
        </div>
      </section>

      <IgrejasPaginacao
        paginaAtual={page}
        totalPaginas={totalPaginas}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        search={search}
        lat={temLocalizacao ? latParam : null}
        lon={temLocalizacao ? lonParam : null}
      />
    </div>
  );
}

export default function IgrejasPage({ searchParams }) {
  return (
    <Suspense fallback={<SkeletonPage count={6} label="Carregando igrejas" />}>
      <IgrejasConteudo searchParams={searchParams} />
    </Suspense>
  );
}
