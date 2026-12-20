/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Canonicals, sitemap e URLs legadas do Django usam barra final.
  trailingSlash: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "missaemteresina.com.br" },
      { protocol: "https", hostname: "arquidiocesedeteresina.org.br" },
    ],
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
