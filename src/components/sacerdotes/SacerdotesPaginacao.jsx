import Link from "next/link";

function montarHref(page, q) {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (q) params.set("q", q);
  const qs = params.toString();
  return qs ? `/sacerdotes?${qs}` : "/sacerdotes";
}

export default function SacerdotesPaginacao({
  paginaAtual,
  totalPaginas,
  temAnterior,
  temProxima,
  q,
}) {
  if (totalPaginas <= 1) return null;

  return (
    <section className="pagination-section">
      <div className="container">
        <nav className="pagination-nav" aria-label="Navegação da paginação">
          {temAnterior ? (
            <Link
              href={montarHref(paginaAtual - 1, q)}
              className="page-btn arrow-btn"
              aria-label="Página anterior"
            >
              ← Anterior
            </Link>
          ) : (
            <span className="page-btn arrow-btn disabled">← Anterior</span>
          )}

          <div className="page-numbers">
            <span className="page-current">
              Página {paginaAtual} de {totalPaginas}
            </span>
          </div>

          {temProxima ? (
            <Link
              href={montarHref(paginaAtual + 1, q)}
              className="page-btn arrow-btn"
              aria-label="Próxima página"
            >
              Próxima →
            </Link>
          ) : (
            <span className="page-btn arrow-btn disabled">Próxima →</span>
          )}
        </nav>
      </div>
    </section>
  );
} 