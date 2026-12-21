import { gerarResumo } from "@/services/oracoes";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Pagination from "@/components/ui/Pagination";

function montarUrlPagina(page, categoria) {
  const params = new URLSearchParams();
  if (categoria) params.set("categoria", categoria);
  params.set("page", String(page));
  return `/oracoes?${params.toString()}`;
}

export default function OracoesLista({
  itens,
  paginaAtual,
  totalPaginas,
  categoriaSelecionada,
}) {
  if (!itens.length) {
    return (
      <article className="lp-content-column">
        <EmptyState
          icon={<Icon name="book" size={28} />}
          title="Nenhuma oração encontrada"
          description="Não encontramos orações para esta categoria. Escolha outra categoria ao lado ou veja todas as orações disponíveis."
          action="Ver todas as orações"
          actionHref="/oracoes/"
        />
      </article>
    );
  }

  return (
    <article className="lp-content-column">
      <div className="lp-list-wrapper">
        {itens.map((oracao) => (
          <section
            key={oracao.slug}
            className="lp-reading-section lp-prayer-card"
          >
            <span className="lp-section-label">{oracao.categoria}</span>
            <h2 className="lp-reading-title">{oracao.titulo}</h2>
            <p className="lp-reading-excerpt">{gerarResumo(oracao.texto)}</p>

            <Button
              href={`/oracoes/${oracao.slug}`}
              size="sm"
              iconRight={<Icon name="chevronRight" size={16} />}
            >
              Rezar agora
            </Button>
          </section>
        ))}
      </div>

      {/* PAGINAÇÃO */}
      <Pagination
        paginaAtual={paginaAtual}
        totalPaginas={totalPaginas}
        temAnterior={paginaAtual > 1}
        temProxima={paginaAtual < totalPaginas}
        buildHref={(page) => montarUrlPagina(page, categoriaSelecionada)}
        ariaLabel="Navegação das orações"
      />
    </article>
  );
}
