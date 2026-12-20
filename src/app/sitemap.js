import { getTodasOracoes } from "@/services/oracoes";

const BASE = "https://missaemteresina.com.br";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://missaemteresina.com.br/api";

async function buscarTodosSlugs(endpoint) {
  const slugs = [];
  let url = `${API_BASE_URL}/${endpoint}/`;
  try {
    for (let pagina = 0; pagina < 60 && url; pagina += 1) {
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        next: { revalidate: 3600 },
      });
      if (!response.ok) break;
      const data = await response.json();
      const results = Array.isArray(data?.results) ? data.results : [];
      for (const item of results) if (item?.slug) slugs.push(item.slug);
      url = typeof data?.next === "string" ? data.next : null;
    }
  } catch {
    // API fora do ar: sitemap continua com rotas estáticas e orações.
  }
  return [...new Set(slugs)];
}

export default async function sitemap() {
  const [igrejas, sacerdotes] = await Promise.all([
    buscarTodosSlugs("igrejas"),
    buscarTodosSlugs("clerigos"),
  ]);
  const estaticas = [
    ["", 1, "daily"], ["missa-hoje", 0.95, "daily"],
    ["missa-domingo", 0.9, "weekly"], ["confissao", 0.9, "weekly"],
    ["igrejas", 0.9, "daily"], ["celebracoes", 0.85, "daily"],
    ["sacerdotes", 0.7, "weekly"],
    ["liturgia", 0.8, "daily"], ["santo-do-dia", 0.8, "daily"],
    ["oracoes", 0.7, "weekly"], ["exame-de-consciencia", 0.8, "monthly"],
    ["quem-somos", 0.5, "monthly"], ["contato", 0.5, "monthly"],
  ].map(([path, priority, changeFrequency]) => ({
    url: path ? `${BASE}/${path}/` : `${BASE}/`,
    changeFrequency,
    priority,
  }));
  return [
    ...estaticas,
    ...igrejas.map((slug) => ({ url: `${BASE}/igrejas/${slug}/`, changeFrequency: "weekly", priority: 0.9 })),
    ...sacerdotes.map((slug) => ({ url: `${BASE}/sacerdotes/${slug}/`, changeFrequency: "monthly", priority: 0.6 })),
    ...getTodasOracoes().map((o) => ({ url: `${BASE}/oracoes/${o.slug}/`, changeFrequency: "monthly", priority: 0.6 })),
    // Notícias republicadas ficam fora do sitemap (noindex, follow).
  ];
}
