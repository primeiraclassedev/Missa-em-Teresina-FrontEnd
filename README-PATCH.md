# Patch SEO — Front-end Missa em Teresina (20/12/2026)

Extraia este zip **na raiz do repositório `Missa-em-Teresina-FrontEnd`**, por cima
dos arquivos atuais. Contém somente arquivos novos/alterados. Identidade visual
intacta. Base: `auditoria-seo-frontend-20-12.md` (plano P0/P1).

## Como aplicar
1. Extrair na raiz do repo (substituir quando perguntar).
2. `npm install && npm run build && npm run start` para conferir localmente.
3. Commitar e fazer deploy. Depois seguir "Pós-deploy" abaixo.

## Arquivos e o que mudou

### P0 — estrutura
- `next.config.mjs` — `trailingSlash: true` (canonical × URL real × legado Django
  alinhados); redirects permanentes (308, equivalente ao 301) de `/missas/` →
  `/missa-hoje/`, `/confissoes/` → `/confissao/`,
  `/exame-de-consciencia-confissao/` → `/exame-de-consciencia/`, `/mapa/` →
  `/igrejas/`; `images.remotePatterns` para os domínios de mídia.
- `src/app/sitemap.js` (novo) — sitemap dinâmico: rotas estáticas (incl. as 3
  novas) + todas as igrejas e sacerdotes paginando a API + 118 orações locais.
  Se a API cair, o sitemap continua com estáticas/orações. Notícias fora
  (noindex). Sem `lastModified` inventado.
- `src/app/robots.js` (novo) — libera o site, bloqueia `/api/ /admin/
  /dashboard/ /login/ /logout/` e aponta o sitemap sem www.
- `public/img/logo/favicon32x32.png`, `favicon180x180.png`,
  `favicon192x192.png`, `icon512x512.png` (novos) — gerados do símbolo da logo
  existente (os caminhos já eram referenciados no layout e davam 404).
- `public/manifest.json` — manifesto PWA válido (antes 0 bytes).
- `public/service-worker.js` — SW mínimo: network-first para páginas (horário
  fresco), cache só de estáticos/ícones, reserva offline da última página.
- `src/app/igrejas/[slug]/page.js` — JSON-LD `Church` (sem
  `openingHoursSpecification` de missa), `hasMap`, `sameAs`, `containedInPlace`,
  `BreadcrumbList` + breadcrumb visual, title com bairro, description com
  horários reais de domingo (quando há), igrejas relacionadas do mesmo bairro,
  link "corrigir horário", OG sem dimensões falsas.
- `src/app/noticias/page.js` e `src/app/noticias/[id]/page.js` —
  `robots: { index: false, follow: true }` (conteúdo republicado da
  Arquidiocese não compete com a fonte; leitura no site continua).

### P1 — páginas de intenção e conteúdo
- `src/app/missa-hoje/page.js` (novo) — missas de hoje (dia calculado em
  America/Fortaleza, title dinâmico com data via `connection()`), FAQ + schema.
- `src/app/missa-domingo/page.js` (novo) — missas de domingo.
- `src/app/confissao/page.js` (novo) — horários de confissão + ponte para o
  exame de consciência. **Atenção:** em 20/12/2026 a API de produção retorna
  `count: 0` para `categoria=confissao` — a página mostra estado vazio
  gracioso, mas só ganha força quando houver confissões cadastradas/ativas no
  back-end (ver pendências).
- `src/components/celebracoes/CelebracoesIntencao.jsx` (novo) — listagem
  compartilhada das 3 rotas, reusando `CelebracaoCard`/paginação e o CSS de
  celebrações.
- `src/components/celebracoes/CelebracoesPaginacao.jsx` — prop `basePath`
  (paginação dentro da rota de intenção; padrão continua `/celebracoes`).
- `src/components/seo/JsonLd.jsx` (novo) — componente JSON-LD + helper de
  breadcrumb.
- Titles/descriptions da tabela 8.4 da auditoria aplicados em:
  `src/app/layout.js` (home), `celebracoes`, `contato`,
  `exame-de-consciencia`, `igrejas`, `liturgia`, `noticias`, `oracoes`,
  `quem-somos`, `sacerdotes`, `santo-do-dia` (arquivos `page.js` de cada rota).
- `src/app/layout.js` — `metadataBase`, schema `Organization` + `WebSite`,
  Font Awesome fora do caminho crítico (preload + `media=print`→`all`, com
  `noscript`).
- `src/app/sacerdotes/[slug]/page.js` — title "Padre {Nome} — Onde Celebra em
  Teresina", description com ofício, removida keyword sem sentido e dimensões
  OG falsas.
- `src/app/oracoes/[slug]/page.js` — title/OG/Twitter completos, fonte exibida
  quando registrada no JSON, orações relacionadas da mesma categoria,
  breadcrumb schema.
- Links internos: `src/components/Header.jsx` (Missa Hoje no menu, CTA
  "Encontrar Missa" → `/missa-hoje/`, logo PNG com dimensões),
  `src/components/Footer.jsx` (todas as seções), `src/components/Hero.jsx`
  (CTA principal → missa hoje, secundário → missa domingo, frase "horários de
  missa em Teresina hoje"), `src/components/QuickLinks.jsx` (âncoras
  descritivas), atalhos indexáveis no topo de `/celebracoes`.

### Performance segura
- Logo do header: SVG de 246 KB (PNG embutido em base64) → PNG já existente
  `public/img/logo_missa_em_teresina.png` (117 KB) com `width/height`.
- Font Awesome não bloqueante (acima). `next/image` em massa **não** foi
  aplicado: cards/detalhes usam `<img>` com fallback de erro e CSS próprio;
  trocar tudo sem teste visual arrisca layout/CLS. Fica como pendência.

## Testes realizados (20/12/2026, API de produção acessível)
- `npm install` + `npm run build`: **passou** (141 rotas; `/missa-hoje`,
  `/missa-domingo`, `/confissao`, `/sitemap.xml`, `/robots.txt` gerados).
- Smoke test com `next start` + curl: `/`, `/missa-hoje/`, `/missa-domingo/`
  (234 horários), `/confissao/` (200, estado vazio — API retorna 0),
  `/sitemap.xml` (475 URLs: estáticas + igrejas + sacerdotes + orações),
  `/robots.txt`, `/noticias/` (noindex presente), página de igreja (title com
  bairro, schema Church + Breadcrumb, sem openingHours), `/manifest.json` e
  favicon 200. Redirects antigos: 308 para os destinos certos; `/igrejas` →
  `/igrejas/`. Canonicals conferidos (home, missa-hoje, igreja, paginação).
- Os 3 endpoints antes incertos existem em produção (200):
  `celebracoes/missas_proximas_por_perto/`, `GET /celebracoes/` com filtros e
  `GET /clerigos/`.
- `npm run lint`: 7 erros/11 warnings **pré-existentes** (setState em efeito,
  `<img>`), nenhum introduzido por este patch.

## Pendências (fora deste patch)
1. **Host www × sem www** é DNS/deploy: redirecionar `www` → sem www (301/308)
   no servidor/CDN e alinhar a propriedade do Search Console. O front inteiro
   já usa sem www.
2. **Confissões zeradas na API** (`categoria=confissao` → 0 em 20/12): cadastrar
   horários de confissão ou verificar o filtro de próximas datas no back-end;
   sem dado, `/confissao/` fica fina.
3. `next/image` nas imagens de conteúdo (cards, detalhe, notícia, santo) +
   hero da igreja como imagem real (hoje background CSS) — fazer com teste
   visual página a página.
4. Páginas por bairro (P2 da auditoria), paginação 24/página e title por
   página de lista, noindex em busca/filtro, analytics.
5. Logo PNG ainda tem 117 KB; gerar WebP/versão menor do header quando houver
   arte-fonte. O SVG de 246 KB continua no repo, mas não é mais carregado.
6. Manter `/api/`, `/media/` e `/static/` do Django acessíveis (dados, fotos e
   imagens OG dependem deles).

## Pós-deploy (Search Console)
1. Confirmar propriedade do host final **sem www**.
2. Enviar `https://missaemteresina.com.br/sitemap.xml`.
3. Pedir indexação da home e de `/missa-hoje/`.
4. Validar JSON-LD (Rich Results Test) em 1 igreja e na home.
5. Acompanhar cobertura/404 diariamente por 2 semanas; manter os redirects
   por pelo menos 1 ano.
