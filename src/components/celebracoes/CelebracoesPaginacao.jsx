import Pagination from "@/components/ui/Pagination";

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
  return (
    <Pagination
      paginaAtual={paginaAtual}
      totalPaginas={totalPaginas}
      temAnterior={temAnterior}
      temProxima={temProxima}
      buildHref={(page) => montarHref(page, filtros, basePath)}
      ariaLabel="Navegação da página de celebrações"
    />
  );
}
