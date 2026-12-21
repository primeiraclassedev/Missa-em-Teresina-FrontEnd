import { Suspense } from "react";
import { canonicalUrl } from "@/config/site";
import CelebracoesIntencao from "@/components/celebracoes/CelebracoesIntencao";
import SkeletonPage from "@/components/ui/SkeletonPage";

const TITULO = "Horários de Missa de Domingo em Teresina | Missa em Teresina";
const DESCRICAO = "Todas as missas de domingo em Teresina (PI) por horário e bairro: manhã, tarde e noite nas igrejas e paróquias cadastradas.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const canonical = canonicalUrl("/missa-domingo/", page);
  return { title: TITULO, description: DESCRICAO, alternates: { canonical },
    openGraph: { type: "website", siteName: "Missa em Teresina", title: TITULO, description: DESCRICAO, url: canonical, locale: "pt_BR" },
    twitter: { card: "summary_large_image", site: "@missaemteresina", title: TITULO, description: DESCRICAO } };
}

async function Conteudo({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  return (
    <CelebracoesIntencao
      titulo="Missas de domingo em Teresina"
      etiqueta="Missa de domingo"
      intro="Horários das missas dominicais nas igrejas de Teresina, da primeira missa da manhã à missa da noite, com bairro e endereço para você escolher a mais perto."
      filtros={{ page, dia: "domingo", categoria: "missa" }}
      basePath="/missa-domingo"
      linksRelacionados={[
        { href: "/missa-hoje/", label: "Missas de hoje" },
        { href: "/confissao/", label: "Horários de confissão" },
        { href: "/igrejas/", label: "Igrejas por bairro" },
        { href: "/santo-do-dia/", label: "Santo do dia" },
      ]}
      faq={[
        { pergunta: "Qual é o horário da missa de domingo em Teresina?", resposta: "Cada paróquia tem seus horários; a lista acima reúne as missas de domingo cadastradas, ordenadas por horário. Abra a página da igreja para ver todos os dias." },
      ]}
    />
  );
}

export default function MissaDomingoPage({ searchParams }) {
  return (
    <Suspense fallback={<SkeletonPage count={6} label="Carregando missas de domingo" />}>
      <Conteudo searchParams={searchParams} />
    </Suspense>
  );
}
