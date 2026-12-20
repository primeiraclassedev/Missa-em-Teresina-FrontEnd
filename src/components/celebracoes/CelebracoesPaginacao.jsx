import Link from "next/link";

function montarHref(page, filtros, basePath = "/celebracoes") {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (filtros?.dia) params.set("dia", filtros.dia);
  if (filtros?.categoria) params.set("categoria", filtros.categoria);
  if (filtros?.bairro) params.set("bairro", filtros.bairro);
  if (filtros?.horario_inicio) {
    params.set("horario_inicio", filtros.horario_inicio);
  }
  if (filtros?.latitude != null && filtros?.longitude != null) {
    params.set("lat", String(filtros.latitude));
    params.set("lng", String(filtros.longitude));
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : `${basePath}/`;
}

export default function CelebracoesPaginacao({
  paginaAtual,
  totalPaginas,
  temAnterior,
  temProxima,
  filtros,
  basePath = "/celebracoes",
}) {
  if (totalPaginas <= 1) return null;

  return (
    <nav className="paginacao" aria-label="Navegação da página">
      <ul className="paginacao-lista">
        {temAnterior && (
          <>
            <li className="paginacao-item">
              <Link
                href={montarHref(1, filtros, basePath)}
                className="paginacao-link"
                aria-label="Primeira página"
              >
                &laquo; primeira
              </Link>
            </li>
            <li className="paginacao-item">
              <Link
                href={montarHref(paginaAtual - 1, filtros, basePath)}
                className="paginacao-link"
                aria-label="Página anterior"
              >
                anterior
              </Link>
            </li>
          </>
        )}

        <li className="paginacao-item paginacao-item-ativo">
          <span className="paginacao-link">
            Página {paginaAtual} de {totalPaginas}
          </span>
        </li>

        {temProxima && (
          <>
            <li className="paginacao-item">
              <Link
                href={montarHref(paginaAtual + 1, filtros, basePath)}
                className="paginacao-link"
                aria-label="Próxima página"
              >
                próxima
              </Link>
            </li>
            <li className="paginacao-item">
              <Link
                href={montarHref(totalPaginas, filtros, basePath)}
                className="paginacao-link"
                aria-label="Última página"
              >
                última &raquo;
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}