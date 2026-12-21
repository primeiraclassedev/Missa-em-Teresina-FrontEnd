import Pagination from "@/components/ui/Pagination";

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
  return (
    <Pagination
      paginaAtual={paginaAtual}
      totalPaginas={totalPaginas}
      temAnterior={temAnterior}
      temProxima={temProxima}
      buildHref={(page) => montarHref(page, q)}
      ariaLabel="Navegação da lista de sacerdotes"
    />
  );
}
