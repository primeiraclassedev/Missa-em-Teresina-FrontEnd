import Link from "next/link";
import { gerarResumo } from "@/services/oracoes";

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
        <div className="lp-list-wrapper">
          <p className="empty-state">
              Nenhuma oração encontrada para esta categoria.
            </p>
        </div>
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

            <Link href={`/oracoes/${oracao.slug}`} className="lp-btn-rezar">
              Rezar Agora <i className="fas fa-chevron-right" />
            </Link>
          </section>
        ))}
      </div>

      {/* PAGINAÇÃO */}
      {totalPaginas > 1 && (
        <nav className="lp-pagination" aria-label="Navegação de páginas">
          <div className="lp-pagination__controls">
            {paginaAtual > 1 && (
              <>
                <Link
                  href={montarUrlPagina(1, categoriaSelecionada)}
                  className="lp-page-link"
                  title="Primeira Página"
                >
                  <i className="fas fa-angle-double-left" />
                </Link>
                <Link
                  href={montarUrlPagina(paginaAtual - 1, categoriaSelecionada)}
                  className="lp-page-link"
                >
                  Anterior
                </Link>
              </>
            )}

            <span className="lp-page-current">
              {paginaAtual} / {totalPaginas}
            </span>

            {paginaAtual < totalPaginas && (
              <>
                <Link
                  href={montarUrlPagina(paginaAtual + 1, categoriaSelecionada)}
                  className="lp-page-link"
                >
                  Próxima
                </Link>
                <Link
                  href={montarUrlPagina(totalPaginas, categoriaSelecionada)}
                  className="lp-page-link"
                  title="Última Página"
                >
                  <i className="fas fa-angle-double-right" />
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}