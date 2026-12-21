import Link from "next/link";
import Icon from "./Icon";

/**
 * Paginação única do sistema.
 * `buildHref(page)` deve retornar a URL completa da página (incluindo filtros).
 */
export default function Pagination({
  paginaAtual = 1,
  totalPaginas = 1,
  temAnterior,
  temProxima,
  buildHref,
  ariaLabel = "Navegação de páginas",
}) {
  if (!buildHref || !totalPaginas || totalPaginas <= 1) return null;

  const podeVoltar = temAnterior ?? paginaAtual > 1;
  const podeAvancar = temProxima ?? paginaAtual < totalPaginas;

  return (
    <nav className="ui-pagination" aria-label={ariaLabel}>
      {podeVoltar ? (
        <>
          <Link
            href={buildHref(1)}
            className="ui-pagination__link"
            aria-label="Primeira página"
          >
            <Icon name="chevronsLeft" size={16} />
            <span className="ui-pagination__label">Primeira</span>
          </Link>
          <Link
            href={buildHref(paginaAtual - 1)}
            className="ui-pagination__link"
            aria-label="Página anterior"
          >
            <Icon name="chevronLeft" size={16} />
            <span className="ui-pagination__label">Anterior</span>
          </Link>
        </>
      ) : (
        <span className="ui-pagination__link is-disabled" aria-disabled="true">
          <Icon name="chevronLeft" size={16} />
          <span className="ui-pagination__label">Anterior</span>
        </span>
      )}

      <span className="ui-pagination__status" aria-current="page">
        Página {paginaAtual} de {totalPaginas}
      </span>

      {podeAvancar ? (
        <>
          <Link
            href={buildHref(paginaAtual + 1)}
            className="ui-pagination__link"
            aria-label="Próxima página"
          >
            <span className="ui-pagination__label">Próxima</span>
            <Icon name="chevronRight" size={16} />
          </Link>
          <Link
            href={buildHref(totalPaginas)}
            className="ui-pagination__link"
            aria-label="Última página"
          >
            <span className="ui-pagination__label">Última</span>
            <Icon name="chevronsRight" size={16} />
          </Link>
        </>
      ) : (
        <span className="ui-pagination__link is-disabled" aria-disabled="true">
          <span className="ui-pagination__label">Próxima</span>
          <Icon name="chevronRight" size={16} />
        </span>
      )}
    </nav>
  );
}
