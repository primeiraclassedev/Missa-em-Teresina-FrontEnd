/**
 * Configuração central do site e das APIs.
 *
 * Todos os valores podem ser sobrescritos por variáveis de ambiente
 * (veja o arquivo `.env.example`). Os fallbacks mantêm o comportamento
 * atual caso alguma variável não seja definida.
 *
 * Observação: variáveis consumidas no cliente precisam do prefixo
 * `NEXT_PUBLIC_` para serem embutidas pelo Next.js no bundle.
 */

function removerBarraFinal(url = "") {
  return String(url).trim().replace(/\/+$/, "");
}

function garantirBarraFinal(url = "") {
  return `${removerBarraFinal(url)}/`;
}

/** URL pública do site (usada em canonicals, Open Graph, sitemap e robots). */
export const SITE_URL = removerBarraFinal(
  process.env.NEXT_PUBLIC_SITE_URL || "https://missaemteresina.com.br"
);

/** Base para imagens/mídias relativas vindas da API (ex.: /media/...). */
export const MEDIA_BASE_URL = removerBarraFinal(
  process.env.NEXT_PUBLIC_MEDIA_URL || SITE_URL
);

/** Base da API principal do projeto. */
export const API_BASE_URL = removerBarraFinal(
  process.env.NEXT_PUBLIC_API_URL || `${SITE_URL}/api`
);

/** API de liturgia diária (v2). */
export const LITURGIA_API_URL = garantirBarraFinal(
  process.env.NEXT_PUBLIC_LITURGIA_API_URL ||
    "https://liturgia.up.railway.app/v2/"
);

/** API REST do WordPress da Arquidiocese de Teresina. */
export const WP_API_BASE_URL = removerBarraFinal(
  process.env.NEXT_PUBLIC_WP_API_URL ||
    "https://arquidiocesedeteresina.org.br/wp-json/wp/v2"
);

/** Endereço público do site da Arquidiocese (links de notícias e fonte). */
export const WP_SITE_URL = removerBarraFinal(
  process.env.NEXT_PUBLIC_WP_SITE_URL || "https://arquidiocesedeteresina.org.br"
);

/** Endpoints da API principal. */
export const ENDPOINTS = Object.freeze({
  quantidades: `${API_BASE_URL}/quantidades/`,
  contatos: `${API_BASE_URL}/contatos/`,
  proximasMissas: `${API_BASE_URL}/celebracoes/missas_proximas_por_perto/`,
  celebracoes: `${API_BASE_URL}/celebracoes/`,
  igrejas: `${API_BASE_URL}/igrejas/`,
  sacerdotes: `${API_BASE_URL}/clerigos/`,
  santoDoDia: `${API_BASE_URL}/santo-do-dia/`,
});

/** Cor de tema do navegador (deve acompanhar --secondary em globals.css). */
export const THEME_COLOR = "#1E3A5F";

/** Imagens padrão locais (servidas pelo próprio Next.js). */
export const IMAGEM_PADRAO = "/img/logo_missa_em_teresina.png";
export const IMAGEM_PADRAO_NOTICIA = "/img/igreja-placeholder.webp";

/** Imagem padrão de Open Graph/Twitter. */
export const IMAGEM_OG_PADRAO = `${MEDIA_BASE_URL}/img/logo/logo_1200x630.png`;

/** Monta uma URL absoluta do site a partir de um caminho. */
export function siteUrl(caminho = "/") {
  if (!caminho) return `${SITE_URL}/`;
  if (/^https?:\/\//i.test(caminho)) return caminho;
  const normalizado = caminho.startsWith("/") ? caminho : `/${caminho}`;
  return `${SITE_URL}${normalizado}`;
}

/** Resolve uma URL de mídia relativa contra MEDIA_BASE_URL. */
export function mediaUrl(url) {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return `${MEDIA_BASE_URL}${url}`;
  return `${MEDIA_BASE_URL}/${url}`;
}

/** Canonical de uma página, com suporte a paginação via `?page=`. */
export function canonicalUrl(caminho = "/", pagina = 1) {
  const base = siteUrl(caminho).replace(/\/?$/, "/");
  return Number(pagina) > 1 ? `${base}?page=${pagina}` : base;
}
