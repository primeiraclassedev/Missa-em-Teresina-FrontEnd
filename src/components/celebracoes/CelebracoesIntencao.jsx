import Link from "next/link";
import { getCelebracoes } from "@/services/api";
import CelebracaoCard from "@/components/celebracoes/CelebracaoCard";
import CelebracoesPaginacao from "@/components/celebracoes/CelebracoesPaginacao";
import JsonLd from "@/components/seo/JsonLd";
import "@/app/celebracoes/lista_celebracoes.css";

export const DIAS_SEMANA = [
  "domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado",
];

export function hojeEmTeresina() {
  const agora = new Date();
  const partes = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Fortaleza",
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  }).formatToParts(agora);
  const get = (t) => partes.find((p) => p.type === t)?.value || "";
  const diaSemanaIdx = new Date(
    agora.toLocaleString("en-US", { timeZone: "America/Fortaleza" })
  ).getDay();
  return {
    dia: DIAS_SEMANA[diaSemanaIdx],
    rotulo: `${get("weekday")}, ${get("day")} de ${get("month")} de ${get("year")}`,
    dataCurta: `${get("day")} de ${get("month")}`,
    diaSemana: get("weekday"),
  };
}

export default async function CelebracoesIntencao({
  titulo, etiqueta, intro, filtros, basePath, linksRelacionados = [], faq = [],
}) {
  const { count, total_pages, current_page, next, previous, filtros_aplicados, results, erro } =
    await getCelebracoes(filtros);
  const faqJsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.pergunta,
          acceptedAnswer: { "@type": "Answer", text: item.resposta },
        })),
      }
    : null;
  return (
    <div className="pagina-celebracoes">
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
      <section className="cabecalho-celebracoes">
        <div className="container-celebracoes">
          <div className="cabecalho-conteudo">
            <div>
              <span className="cabecalho-etiqueta">{etiqueta}</span>
              <h1>{titulo}</h1>
              <p>{intro}</p>
            </div>
            <div className="cabecalho-resumo">
              <strong>{count}</strong>
              <span>{count === 1 ? "horário encontrado" : "horários encontrados"}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="container-celebracoes">
        {linksRelacionados.length > 0 && (
          <nav aria-label="Horários relacionados" style={{ display: "flex", flexWrap: "wrap", gap: "12px", margin: "24px 0" }}>
            {linksRelacionados.map((link) => (
              <Link key={link.href} href={link.href} className="botao-detalhes">{link.label}</Link>
            ))}
          </nav>
        )}
        {erro && (
          <div role="alert" style={{ padding: "16px", marginBottom: "24px", borderRadius: "8px", backgroundColor: "#fce8e6", color: "#c5221f", textAlign: "center" }}>
            {erro}
          </div>
        )}
        {results.length > 0 ? (
          <section className="grade-celebracoes">
            {results.map((celebracao) => (
              <CelebracaoCard
                key={`${celebracao.id}-${celebracao.proxima_data_iso || ""}`}
                celebracao={celebracao}
                hojeIso={filtros_aplicados?.hoje}
              />
            ))}
          </section>
        ) : (
          !erro && (
            <p style={{ textAlign: "center", padding: "40px 0" }}>
              Nenhum horário cadastrado para esta busca no momento. Veja{" "}
              <Link href="/igrejas/">todas as igrejas de Teresina</Link> ou{" "}
              <Link href="/celebracoes/">todas as celebrações</Link>.
            </p>
          )
        )}
        {faq.length > 0 && (
          <section style={{ margin: "40px 0" }}>
            <h2>Perguntas frequentes</h2>
            {faq.map((item) => (
              <div key={item.pergunta} style={{ marginTop: "16px" }}>
                <h3>{item.pergunta}</h3>
                <p>{item.resposta}</p>
              </div>
            ))}
          </section>
        )}
      </div>
      <CelebracoesPaginacao
        paginaAtual={current_page}
        totalPaginas={total_pages}
        temAnterior={Boolean(previous)}
        temProxima={Boolean(next)}
        filtros={{}}
        basePath={basePath}
      />
    </div>
  );
}
