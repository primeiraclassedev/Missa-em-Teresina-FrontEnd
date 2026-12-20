import Link from "next/link";

function montarHref(page, search, lat, lon) {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (search) params.set("search", search);
  if (lat !== null && lon !== null) {
    params.set("lat", String(lat));
    params.set("lon", String(lon));
  }
  const qs = params.toString();
  return qs ? `/igrejas?${qs}` : "/igrejas";
}

export default function IgrejasPaginacao({
  paginaAtual,
  totalPaginas,
  temAnterior,
  temProxima,
  search,
  lat,
  lon,
}) {
  if (totalPaginas <= 1) return null;

  return (
    <section className="pagination-section">
      <div className="container">
        <nav className="pagination-nav" aria-label="Navegação da paginação">
          {temAnterior ? (
            <Link
              href={montarHref(paginaAtual - 1, search, lat, lon)}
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
              href={montarHref(paginaAtual + 1, search, lat, lon)}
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