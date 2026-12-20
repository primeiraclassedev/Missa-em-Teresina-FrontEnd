export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://missaemteresina.com.br/api";

export const ENDPOINTS = {
  quantidades: `${API_BASE_URL}/quantidades/`,
  contatos: `${API_BASE_URL}/contatos/`,
  proximasMissas: `${API_BASE_URL}/celebracoes/missas_proximas_por_perto/`,
  celebracoes: `${API_BASE_URL}/celebracoes/`,
  igrejas: `${API_BASE_URL}/igrejas/`,
  sacerdotes: `${API_BASE_URL}/clerigos/`,
  santoDoDia: `${API_BASE_URL}/santo-do-dia/`,
};

export async function getQuantidades() {
  try {
    const response = await fetch(ENDPOINTS.quantidades, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar quantidades: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro na requisição de quantidades:", error);
    return {
      igrejas: 246,
      celebracoes: 951,
      sacerdotes: 100,
    };
  }
}

export async function enviarContato(dados) {
  const response = await fetch(ENDPOINTS.contatos, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const mensagemErro =
      (typeof data?.mensagem === "string" ? data.mensagem : null) ||
      (Array.isArray(data?.mensagem) ? data.mensagem[0] : null) ||
      data?.nome?.[0] ||
      data?.contato?.[0] ||
      data?.email?.[0] ||
      data?.telefone?.[0] ||
      "Não foi possível enviar. Verifique os dados e tente novamente.";

    const erro = new Error(mensagemErro);
    erro.details = data;
    throw erro;
  }

  return data;
}

export async function getProximasMissas() {
  try {
    const response = await fetch(ENDPOINTS.proximasMissas, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      // Cache curto (5 min) porque as próximas missas mudam conforme o horário
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar próximas missas: ${response.status}`);
    }

    const data = await response.json();
    return data?.resultados ?? [];
  } catch (error) {
    console.error("Erro na requisição de próximas missas:", error);
    return [];
  }
}

export async function getSantoDoDia(data = null) {
  try {
    const url = data
      ? `${ENDPOINTS.santoDoDia}${data}/`
      : ENDPOINTS.santoDoDia;

    const response = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`Erro ao buscar Santo do Dia: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro na requisição de Santo do Dia:", error);
    return null;
  }
}

export const LITURGIA_API_URL = "https://liturgia.up.railway.app/v2/";

export async function getLiturgia(data = null) {
  try {
    let url = LITURGIA_API_URL;

    // Se o usuário escolheu uma data no input (YYYY-MM-DD),
    // converte para os query params (?dia=DD&mes=MM&ano=YYYY) usados pela API v2
    if (data && /^\d{4}-\d{2}-\d{2}$/.test(data)) {
      const [ano, mes, dia] = data.split("-");
      url = `${LITURGIA_API_URL}?dia=${dia}&mes=${mes}&ano=${ano}`;
    }

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar liturgia: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro na requisição da liturgia:", error);
    return null;
  }
}

export const WP_API_BASE_URL =
  "https://arquidiocesedeteresina.org.br/wp-json/wp/v2";

function formatarDataNoticia(dataIso) {
  if (!dataIso) return "";
  const data = new Date(dataIso);
  if (Number.isNaN(data.getTime())) return "";

  const dataStr = data.toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const horaStr = data.toLocaleTimeString("pt-BR", {
    timeZone: "America/Fortaleza",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${dataStr} ${horaStr}`;
}

function decodificarEntidadesHtml(texto) {
  if (!texto) return "";
  return texto
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8217;/g, "’")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function tratarNoticia(item) {
  const midias = item?._embedded?.["wp:featuredmedia"] || [];
  const imagem =
    Array.isArray(midias) && midias.length > 0
      ? midias[0]?.source_url || null
      : null;

  return {
    id: item?.id,
    titulo: decodificarEntidadesHtml(item?.title?.rendered || ""),
    resumo: item?.excerpt?.rendered || "",
    conteudo: item?.content?.rendered || "",
    dataIso: item?.date || null,
    dataFormatada: formatarDataNoticia(item?.date),
    linkOriginal: item?.link || null,
    imagem,
  };
}

export async function getUltimasNoticias(perPage = 12) {
  try {
    const url = `${WP_API_BASE_URL}/posts?per_page=${perPage}&orderby=date&order=desc&_embed=true`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 Next.js App",
      },
      // Atualiza o cache a cada 10 minutos
      next: { revalidate: 600 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar notícias: ${response.status}`);
    }

    const dados = await response.json();
    return {
      noticias: Array.isArray(dados) ? dados.map(tratarNoticia) : [],
      erro: null,
    };
  } catch (error) {
    console.error("Erro na requisição de notícias:", error);
    return {
      noticias: [],
      erro: "Não foi possível carregar as notícias no momento.",
    };
  }
}

export function limparHtml(html) {
  if (!html) return "";
  return decodificarEntidadesHtml(
    html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
  );
}

export function truncarTexto(texto, limite = 160) {
  if (!texto) return "";
  if (texto.length <= limite) return texto;
  return `${texto.slice(0, limite - 1).trimEnd()}…`;
}

function formatarDataExtenso(dataIso) {
  if (!dataIso) return "";
  const data = new Date(dataIso);
  if (Number.isNaN(data.getTime())) return "";

  const dia = data.toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
    day: "2-digit",
  });
  const mes = data.toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
    month: "long",
  });
  const ano = data.toLocaleDateString("pt-BR", {
    timeZone: "America/Fortaleza",
    year: "numeric",
  });

  const mesCapitalizado = mes.charAt(0).toUpperCase() + mes.slice(1);
  return `${dia} de ${mesCapitalizado} de ${ano}`;
}

export async function getNoticiaPorId(id) {
  if (!id) return null;

  try {
    const url = `${WP_API_BASE_URL}/posts/${id}?_embed=true`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0 Next.js App",
      },
      // Cache de 10 minutos
      next: { revalidate: 600 },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Erro ao buscar notícia ${id}: ${response.status}`);
    }

    const dados = await response.json();
    const noticia = tratarNoticia(dados);

    return {
      ...noticia,
      dataExtenso: formatarDataExtenso(noticia.dataIso),
      dataDateTime: noticia.dataIso ? noticia.dataIso.slice(0, 10) : "",
    };
  } catch (error) {
    console.error(`Erro na requisição da notícia ${id}:`, error);
    return null;
  }
}

export async function getIgrejas({
  page = 1,
  search = "",
  latitude = null,
  longitude = null,
} = {}) {
  try {
    const params = new URLSearchParams();

    if (page && Number(page) > 1) {
      params.set("page", String(page));
    }

    if (search && search.trim() !== "") {
      params.set("search", search.trim());
    }

    if (latitude !== null && longitude !== null) {
      params.set("latitude", String(latitude));
      params.set("longitude", String(longitude));
    }

    const queryString = params.toString();
    const url = queryString
      ? `${ENDPOINTS.igrejas}?${queryString}`
      : ENDPOINTS.igrejas;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache de 5 min para equilibrar performance e dados atualizados
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar igrejas: ${response.status}`);
    }

    const data = await response.json();
    return {
      count: data?.count ?? 0,
      next: data?.next ?? null,
      previous: data?.previous ?? null,
      results: Array.isArray(data?.results) ? data.results : [],
      erro: null,
    };
  } catch (error) {
    console.error("Erro na requisição de igrejas:", error);
    return {
      count: 0,
      next: null,
      previous: null,
      results: [],
      erro: "Não foi possível carregar as igrejas no momento.",
    };
  }
}

export async function getIgrejaPorSlug(slug) {
  if (!slug) return null;

  try {
    const url = `${ENDPOINTS.igrejas}${encodeURIComponent(slug)}/`;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache de 10 minutos
      next: { revalidate: 600 },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Erro ao buscar igreja ${slug}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Erro na requisição da igreja ${slug}:`, error);
    return null;
  }
}

export async function getCelebracoesPorIgreja(slug) {
  if (!slug) return [];

  try {
    const url = `${ENDPOINTS.igrejas}${encodeURIComponent(slug)}/celebracoes/`;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache de 10 minutos
      next: { revalidate: 600 },
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Erro ao buscar celebrações da igreja ${slug}:`, error);
    return [];
  }
}

export async function getSacerdotes({ page = 1, q = "" } = {}) {
  try {
    const params = new URLSearchParams();

    if (page && Number(page) > 1) {
      params.set("page", String(page));
    }

    if (q && q.trim() !== "") {
      params.set("q", q.trim());
    }

    const queryString = params.toString();
    const url = queryString
      ? `${ENDPOINTS.sacerdotes}?${queryString}`
      : ENDPOINTS.sacerdotes;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache de 5 minutos
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar sacerdotes: ${response.status}`);
    }

    const data = await response.json();
    return {
      count: data?.count ?? 0,
      total_pages: data?.total_pages ?? 1,
      current_page: data?.current_page ?? (Number(page) || 1),
      next: data?.next ?? null,
      previous: data?.previous ?? null,
      busca: data?.busca ?? q,
      existem_clerigos: data?.existem_clerigos ?? true,
      mensagem: data?.mensagem ?? null,
      results: Array.isArray(data?.results) ? data.results : [],
      erro: null,
    };
  } catch (error) {
    console.error("Erro na requisição de sacerdotes:", error);
    return {
      count: 0,
      total_pages: 1,
      current_page: 1,
      next: null,
      previous: null,
      busca: q,
      existem_clerigos: false,
      mensagem: null,
      results: [],
      erro: "Não foi possível carregar os sacerdotes no momento.",
    };
  }
}


export async function getSacerdotePorSlug(slug) {
  if (!slug) return null;

  try {
    const url = `${ENDPOINTS.sacerdotes}${encodeURIComponent(slug)}/`;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache de 10 minutos
      next: { revalidate: 600 },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Erro ao buscar sacerdote ${slug}: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Erro na requisição do sacerdote ${slug}:`, error);
    return null;
  }
}


export async function getCelebracoes({
  page = 1,
  dia = "",
  categoria = "",
  bairro = "",
  horario_inicio = "",
  lat = null,
  lng = null,
} = {}) {
  try {
    const params = new URLSearchParams();

    if (page && Number(page) > 1) {
      params.set("page", String(page));
    }
    if (dia) {
      params.set("dia", dia);
    }
    if (categoria) {
      params.set("categoria", categoria);
    }
    if (bairro) {
      params.set("bairro", bairro);
    }
    if (horario_inicio) {
      params.set("horario_inicio", horario_inicio);
    }
    if (lat !== null && lng !== null) {
      params.set("lat", String(lat));
      params.set("lng", String(lng));
    }

    const queryString = params.toString();
    const url = queryString
      ? `${ENDPOINTS.celebracoes}?${queryString}`
      : ENDPOINTS.celebracoes;

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      // Cache curto (2 min) pois depende de horário e data atual
      next: { revalidate: 120 },
    });

    if (!response.ok) {
      throw new Error(`Erro ao buscar celebrações: ${response.status}`);
    }

    const data = await response.json();
    return {
      count: data?.count ?? 0,
      total_pages: data?.total_pages ?? 1,
      current_page: data?.current_page ?? (Number(page) || 1),
      next: data?.next ?? null,
      previous: data?.previous ?? null,
      filtros_aplicados: data?.filtros_aplicados ?? {
        dia: "",
        categoria: "",
        bairro: "",
        horario_inicio: "",
        possui_localizacao: false,
        latitude: null,
        longitude: null,
        data_referencia: null,
        hoje: null,
      },
      opcoes_filtros: data?.opcoes_filtros ?? {
        dias: [],
        categorias: [],
        bairros: [],
      },
      results: Array.isArray(data?.results) ? data.results : [],
      erro: null,
    };
  } catch (error) {
    console.error("Erro na requisição de celebrações:", error);
    return {
      count: 0,
      total_pages: 1,
      current_page: 1,
      next: null,
      previous: null,
      filtros_aplicados: {
        dia: "",
        categoria: "",
        bairro: "",
        horario_inicio: "",
        possui_localizacao: false,
        latitude: null,
        longitude: null,
        data_referencia: null,
        hoje: null,
      },
      opcoes_filtros: {
        dias: [],
        categorias: [],
        bairros: [],
      },
      results: [],
      erro: "Não foi possível carregar as celebrações no momento.",
    };
  }
}