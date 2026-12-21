import { MEDIA_BASE_URL, SITE_URL, WP_SITE_URL } from "./src/config/site.js";

function hostnameDe(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

const hostsPermitidos = [
  ...new Set(
    [SITE_URL, MEDIA_BASE_URL, WP_SITE_URL]
      .map(hostnameDe)
      .filter(Boolean)
  ),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Canonicals, sitemap e URLs legadas do Django usam barra final.
  trailingSlash: true,
  images: {
    remotePatterns: hostsPermitidos.map((hostname) => ({
      protocol: "https",
      hostname,
    })),
  },
  async redirects() {
    // permanent:true gera 308 (equivalente permanente ao 301 para SEO).
    return [
      { source: "/missas", destination: "/missa-hoje/", permanent: true },
      { source: "/confissoes", destination: "/confissao/", permanent: true },
      { source: "/exame-de-consciencia-confissao", destination: "/exame-de-consciencia/", permanent: true },
      { source: "/mapa", destination: "/igrejas/", permanent: true },
    ];
  },
};

export default nextConfig;
