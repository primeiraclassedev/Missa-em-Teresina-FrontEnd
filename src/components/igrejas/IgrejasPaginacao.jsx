import Pagination from "@/components/ui/Pagination";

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
  return (
    <Pagination
      paginaAtual={paginaAtual}
      totalPaginas={totalPaginas}
      temAnterior={temAnterior}
      temProxima={temProxima}
      buildHref={(page) => montarHref(page, search, lat, lon)}
      ariaLabel="Navegação da lista de igrejas"
    />
  );
}
