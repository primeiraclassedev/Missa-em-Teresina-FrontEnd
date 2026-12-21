import { getCelebracoes } from "@/services/api";
import CelebracaoCard from "@/components/celebracoes/CelebracaoCard";
import CelebracoesPaginacao from "@/components/celebracoes/CelebracoesPaginacao";
import JsonLd from "@/components/seo/JsonLd";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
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
          <nav aria-label="Horários relacionados" className="related-links">
            {linksRelacionados.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                variant="secondary"
                size="sm"
              >
                {link.label}
              </Button>
            ))}
          </nav>
        )}
        {erro && <Alert variant="error">{erro}</Alert>}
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
            <EmptyState
              icon={<Icon name="calendar" size={28} />}
              title="Nenhum horário encontrado"
              description="Não há horários cadastrados para esta busca no momento. Você pode consultar todas as igrejas de Teresina ou ver todas as celebrações."
              action="Ver igrejas"
              actionHref="/igrejas/"
              secondaryAction="Ver celebrações"
              secondaryHref="/celebracoes/"
            />
          )
        )}
        {faq.length > 0 && (
          <section className="faq-section">
            <h2>Perguntas frequentes</h2>
            {faq.map((item) => (
              <div key={item.pergunta} className="faq-item">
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
