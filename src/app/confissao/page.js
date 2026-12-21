import { Suspense } from "react";
import { canonicalUrl } from "@/config/site";
import CelebracoesIntencao from "@/components/celebracoes/CelebracoesIntencao";
import SkeletonPage from "@/components/ui/SkeletonPage";

const TITULO = "Horários de Confissão em Teresina — Onde se Confessar | Missa em Teresina";
const DESCRICAO = "Igrejas de Teresina (PI) com horário de confissão: dias, horários e endereço. Prepare-se com o exame de consciência.";

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  const canonical = canonicalUrl("/confissao/", page);
  return { title: TITULO, description: DESCRICAO, alternates: { canonical },
    openGraph: { type: "website", siteName: "Missa em Teresina", title: TITULO, description: DESCRICAO, url: canonical, locale: "pt_BR" },
    twitter: { card: "summary_large_image", site: "@missaemteresina", title: TITULO, description: DESCRICAO } };
}

async function Conteudo({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page) || 1);
  return (
    <CelebracoesIntencao
      titulo="Horários de confissão em Teresina"
      etiqueta="Sacramento da reconciliação"
      intro="Igrejas de Teresina com atendimento de confissão cadastrado, com dias e horários. Antes de ir, faça o exame de consciência e confirme o atendimento com a paróquia, pois pode variar em festas e retiros."
      filtros={{ page, categoria: "confissao" }}
      basePath="/confissao"
      linksRelacionados={[
        { href: "/exame-de-consciencia/", label: "Exame de consciência para confissão" },
        { href: "/missa-hoje/", label: "Missas de hoje" },
        { href: "/igrejas/", label: "Todas as igrejas" },
      ]}
      faq={[
        { pergunta: "Onde posso me confessar em Teresina?", resposta: "As igrejas com horário de confissão cadastrado estão listadas acima, com dia, horário e endereço. Toque na igreja para ver telefone e como chegar." },
        { pergunta: "Como me preparar para a confissão?", resposta: "Faça um exame de consciência, arrependa-se dos pecados e, se possível, chegue alguns minutos antes do horário de atendimento." },
      ]}
    />
  );
}

export default function ConfissaoPage({ searchParams }) {
  return (
    <Suspense fallback={<SkeletonPage count={6} label="Carregando horários de confissão" />}>
      <Conteudo searchParams={searchParams} />
    </Suspense>
  );
}
