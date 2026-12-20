import oracoesData from "@/data/oracoes.json";

const ITENS_POR_PAGINA = 9;

export function getTodasOracoes() {
  return oracoesData.oracoes || [];
}

export function getCategoriasOracoes() {
  const categorias = new Set(
    getTodasOracoes()
      .map((oracao) => oracao.categoria)
      .filter(Boolean)
  );
  return Array.from(categorias).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export function gerarResumo(texto = "", limite = 120) {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (limpo.length <= limite) return limpo;
  return `${limpo.slice(0, limite).replace(/\s+\S*$/, "")} …`;
}

export function getOracoesPaginadas({ categoria = "", page = 1 } = {}) {
  const todas = getTodasOracoes();

  const filtradas = categoria
    ? todas.filter((item) => item.categoria === categoria)
    : todas;

  const totalItens = filtradas.length;
  const totalPaginas = Math.max(1, Math.ceil(totalItens / ITENS_POR_PAGINA));
  const paginaAtual = Math.min(Math.max(1, Number(page) || 1), totalPaginas);

  const inicio = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const itens = filtradas.slice(inicio, inicio + ITENS_POR_PAGINA);

  return {
    itens,
    paginaAtual,
    totalPaginas,
    totalItens,
  };
}

export function getOracaoPorSlug(slug) {
  return getTodasOracoes().find((item) => item.slug === slug) || null;
}