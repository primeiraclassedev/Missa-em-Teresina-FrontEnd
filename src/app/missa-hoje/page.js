import { Suspense } from "react";
import { connection } from "next/server";
import { canonicalUrl } from "@/config/site";
import CelebracoesIntencao, { hojeEmTeresina } from "@/components/celebracoes/CelebracoesIntencao";
import SkeletonPage from "@/components/ui/SkeletonPage";

export async function generateMetadata({ searchParams }) {
  await connection(); // title com a data de hoje, por requisição
  const hoje = hojeEmTeresina();
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const titulo = `Missa Hoje em Teresina — Horários de ${hoje.diaSemana}, ${hoje.dataCurta} | Missa em Teresina`;
  const descricao = "Todas as missas de hoje em Teresina (PI) por horário e bairro. Encontre a próxima missa perto de você nas igrejas cadastradas.";
  const canonical = canonicalUrl("/missa-hoje/", page);
  return {
    title: titulo, description: descricao,
    alternates: { canonical },
    openGraph: { type: "website", siteName: "Missa em Teresina", title: titulo, description: descricao, url: canonical, locale: "pt_BR" },
    twitter: { card: "summary_large_image", site: "@missaemteresina", title: titulo, description: descricao },
  };
}

async function Conteudo({ searchParams }) {
  await connection();
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const hoje = hojeEmTeresina();
  return (
    <CelebracoesIntencao
      titulo={`Missas de hoje em Teresina — ${hoje.rotulo}`}
      etiqueta="Horário de missa hoje"
      intro="Veja os horários das missas de hoje nas igrejas de Teresina, ordenados por horário, com bairro, endereço e como chegar. Confira sempre com a paróquia em dias de festa ou celebrações especiais."
      filtros={{ page, dia: hoje.dia, categoria: "missa" }}
      basePath="/missa-hoje"
      linksRelacionados={[
        { href: "/missa-domingo/", label: "Missas de domingo em Teresina" },
        { href: "/confissao/", label: "Horários de confissão" },
        { href: "/igrejas/", label: "Todas as igrejas" },
        { href: "/liturgia/", label: "Liturgia de hoje" },
      ]}
      faq={[
        { pergunta: "Que horas tem missa hoje em Teresina?", resposta: "Os horários de hoje estão listados acima, por horário e igreja. Toque em uma igreja para ver endereço, mapa e os demais dias de celebração." },
        { pergunta: "Os horários estão atualizados?", resposta: "A base é mantida pela comunidade e pode mudar em festas e solenidades. Se encontrar um horário desatualizado, avise pela página de contato." },
      ]}
    />
  );
}

export default function MissaHojePage({ searchParams }) {
  return (
    <Suspense fallback={<SkeletonPage count={6} label="Carregando missas de hoje" />}>
      <Conteudo searchParams={searchParams} />
    </Suspense>
  );
}
