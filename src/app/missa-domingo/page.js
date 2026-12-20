import { Suspense } from "react";
import CelebracoesIntencao from "@/components/celebracoes/CelebracoesIntencao";

const TITULO = "Horários de Missa de Domingo em Teresina | Missa em Teresina";
const DESCRICAO = "Todas as missas de domingo em Teresina (PI) por horário e bairro: manhã, tarde e noite nas igrejas e paróquias cadastradas.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const canonical = page > 1 ? `https://missaemteresina.com.br/missa-domingo/?page=${page}` : "https://missaemteresina.com.br/missa-domingo/";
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
  return <Suspense fallback={<p style={{ textAlign: "center", padding: "60px 0" }}>Carregando missas de domingo...</p>}><Conteudo searchParams={searchParams} /></Suspense>;
}
