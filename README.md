# Missa em Teresina — Front-End

Front-end em **Next.js** do [Missa em Teresina](https://missaemteresina.com.br), plataforma gratuita e voluntária que ajuda fiéis católicos a encontrar igrejas, horários de missas e celebrações, sacerdotes e conteúdo de espiritualidade em Teresina (PI).

Este repositório contém **apenas a interface**. Os dados de igrejas, celebrações, sacerdotes e santo do dia vêm da API REST do back-end Django (repositório `Missa-em-Teresina-V2`), publicada em `https://missaemteresina.com.br/api`. Notícias vêm da API pública do WordPress da Arquidiocese de Teresina e a liturgia diária de uma API externa (ver [Integrações](#integrações-e-endpoints)).

> Documento de produto: ver [`prd.md`](./prd.md).

## Stack

| Item | Versão / observação |
|---|---|
| Next.js | 16.5.3 (App Router, `src/app`) |
| React / React DOM | 19.3.1 |
| Linguagem | JavaScript (sem TypeScript), alias `@/` → `src/` (`jsconfig.json`) |
| Estilos | CSS puro: `globals.css` + um CSS por página/seção e CSS Modules na home (`page.module.css`). Sem Tailwind |
| Fontes | Playfair Display (títulos) e Inter (texto), via `next/font/google` |
| Ícones | Font Awesome 7.3 via CDN (cdnjs), carregado no `layout.js` |
| Lint | ESLint 10 + `eslint-config-next` |
| Config Next | `cacheComponents`, `partialPrefetching` e `reactCompiler` ligados em `next.config.mjs` |

Identidade visual e design system: tokens CSS em `:root` no `src/app/globals.css` (paleta principal — azul-noite `#0C2036` `--primary`, azul `#1E3A5F` `--secondary`, azul de apoio `#4D7FB8` `--support`, dourado `#D4A72C` `--accent` — superfícies, textos, feedback, cores litúrgicas e de redes sociais, tipografia, espaçamentos, raios, sombras, foco e transições). Componentes e páginas devem consumir tokens (`var(--...)`) em vez de valores literais.

## Como rodar

Pré-requisito: Node.js compatível com Next 16 (20.9+).

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Variáveis de ambiente

Todas as URLs externas (site, mídia, APIs) ficam centralizadas em `src/config/site.js`, lidas a partir de variáveis `NEXT_PUBLIC_*` (veja `.env.example`). Copie o arquivo e ajuste conforme o ambiente; sem variáveis, os fallbacks usam a produção.

```bash
cp .env.example .env
```

| Variável | Uso | Padrão |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonicals, Open Graph, sitemap e robots | `https://missaemteresina.com.br` |
| `NEXT_PUBLIC_MEDIA_URL` | Base de imagens/mídias relativas da API | `NEXT_PUBLIC_SITE_URL` |
| `NEXT_PUBLIC_API_URL` | API Django (prefixo `/api`, sem barra final) | `NEXT_PUBLIC_SITE_URL/api` |
| `NEXT_PUBLIC_LITURGIA_API_URL` | API externa de liturgia diária (com barra final) | `https://liturgia.up.railway.app/v2/` |
| `NEXT_PUBLIC_WP_API_URL` | WordPress REST da Arquidiocese (sem barra final) | `https://arquidiocesedeteresina.org.br/wp-json/wp/v2` |
| `NEXT_PUBLIC_WP_SITE_URL` | Site público da Arquidiocese | `https://arquidiocesedeteresina.org.br` |

Para desenvolver contra o Django local, aponte `NEXT_PUBLIC_API_URL` (ex.: `http://localhost:8000/api`) e garanta que o back-end permita CORS para `http://localhost:3000`. O arquivo `.env` é ignorado pelo Git; `.env.example` é versionado.

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção |
| `npm run lint` | ESLint |

## Estrutura de pastas

```
public/
  img/                  logo (PNG/SVG) e imagem de São Carlos Acutis
  manifest.json         manifesto PWA (ver observação abaixo)
  service-worker.js     service worker (ver observação abaixo)
src/
  app/                  rotas (App Router) — uma pasta por página,
                        cada uma com page.js e seu CSS
    page.js             home
    igrejas/            lista e detalhe [slug]
    celebracoes/        lista com filtros
    sacerdotes/         lista e detalhe [slug]
    noticias/           lista e detalhe [id]
    liturgia/           liturgia diária
    santo-do-dia/       santo do dia
    oracoes/            lista e detalhe [slug] (dados locais)
    exame-de-consciencia/
    quem-somos/
    contato/
    layout.js           header, footer, fontes, metadata global, PWA
    globals.css         variáveis de identidade e estilos globais
  components/           componentes por área (igrejas/, celebracoes/,
                        sacerdotes/, noticias/, liturgia/, oracoes/,
                        exame/, contato/, santo/) + Header, Footer, Hero,
                        ProximasMissas, AutoLocation, RegisterSW etc.
  config/
    site.js             URLs, endpoints e helpers de mídia/canonical (via env)
  services/
    api.js              camada única de acesso às APIs (fetch + cache)
    oracoes.js          acesso aos dados locais de orações
  data/
    oracoes.json        118 orações (4 categorias)
    exameData.js        perguntas do exame de consciência por mandamento
  utils/
    formatarMissa.js    mapeia celebração da API para o card da home
    formatarData.js     formatação de datas
```

## Rotas / páginas

| Rota | O que faz | Fonte de dados |
|---|---|---|
| `/` | Hero, atalhos, próximas missas, seção sobre com quantidades, contato | API Django (`celebracoes/missas_proximas_por_perto/`, `quantidades/`) |
| `/igrejas` | Busca por nome, ordenação por proximidade (geolocalização), paginação | `GET /api/igrejas/?page=&search=&latitude=&longitude=` |
| `/igrejas/[slug]` | Detalhe da igreja e suas celebrações, compartilhar | `GET /api/igrejas/<slug>/` e `/api/igrejas/<slug>/celebracoes/` |
| `/celebracoes` | Filtros por dia, categoria, bairro e horário; geolocalização; paginação | `GET /api/celebracoes/?page=&dia=&categoria=&bairro=&horario_inicio=&lat=&lng=` |
| `/sacerdotes` | Busca e paginação de clérigos | `GET /api/clerigos/?page=&q=` |
| `/sacerdotes/[slug]` | Perfil do sacerdote, compartilhar, JSON-LD | `GET /api/clerigos/<slug>/` |
| `/noticias` | Últimas 12 notícias da Arquidiocese | WordPress REST da Arquidiocese |
| `/noticias/[id]` | Matéria completa | WordPress REST (`posts/<id>`) |
| `/liturgia` | Liturgia do dia ou de data escolhida (`?data=AAAA-MM-DD`) | API externa de liturgia |
| `/santo-do-dia` | Santo do dia ou de data escolhida | `GET /api/santo-do-dia/` e `/api/santo-do-dia/<data>/` |
| `/oracoes` | Lista com filtro por categoria e paginação (9/página) | `src/data/oracoes.json` (local) |
| `/oracoes/[slug]` | Texto completo da oração | `src/data/oracoes.json` (local) |
| `/exame-de-consciencia` | Exame interativo por mandamentos, gera roteiro de confissão e compartilhamento | `src/data/exameData.js` (local) |
| `/quem-somos` | Página institucional | Estático |
| `/contato` | Formulário de contato (nome, e-mail, telefone, mensagem) | `POST /api/contatos/` |

## Integrações e endpoints

Toda a comunicação fica em `src/services/api.js`. Base e endpoints são derivados de `src/config/site.js`, configuráveis por `NEXT_PUBLIC_API_URL` (padrão `https://missaemteresina.com.br/api`).

**API Django (Missa em Teresina)**

| Endpoint | Uso | Cache (`revalidate`) |
|---|---|---|
| `GET /quantidades/` | Números da home (igrejas, celebrações, sacerdotes) | 3600s |
| `GET /celebracoes/missas_proximas_por_perto/` | Próximas missas da home (espera `{ resultados: [...] }`) | 300s |
| `GET /igrejas/` (+ `page`, `search`, `latitude`, `longitude`) | Lista/busca de igrejas (paginado DRF: `count`, `next`, `previous`, `results`) | 300s |
| `GET /igrejas/<slug>/` | Detalhe da igreja | 600s |
| `GET /igrejas/<slug>/celebracoes/` | Celebrações da igreja (lista) | 600s |
| `GET /celebracoes/` (+ filtros) | Lista de celebrações com `opcoes_filtros` e `filtros_aplicados` | 120s |
| `GET /clerigos/` (+ `page`, `q`) | Lista/busca de sacerdotes | 300s |
| `GET /clerigos/<slug>/` | Perfil do sacerdote | 600s |
| `GET /santo-do-dia/` e `/santo-do-dia/<data>/` | Santo do dia | 3600s |
| `POST /contatos/` | Formulário de contato | — |

**APIs externas**

| API | Uso | Cache |
|---|---|---|
| `https://arquidiocesedeteresina.org.br/wp-json/wp/v2/posts` | Notícias (`per_page`, `_embed`); detalhe em `posts/<id>` | 600s |
| `https://liturgia.up.railway.app/v2/` | Liturgia diária (`?dia=&mes=&ano=`) | 3600s |

**Comportamento em falha (fallbacks no código):** `quantidades` retorna valores fixos (246 igrejas, 951 celebrações, 100 sacerdotes); listas retornam vazias com mensagem de erro amigável; detalhe inexistente (404) vira página “não encontrado”; liturgia/santo retornam `null` e a página mostra estado vazio. O formulário de contato exibe o erro real retornado pela API (formato DRF).

**Mídia:** imagens relativas retornadas pela API são prefixadas com `MEDIA_BASE_URL` (derivada de `NEXT_PUBLIC_MEDIA_URL` ou `NEXT_PUBLIC_SITE_URL`, via `mediaUrl()` em `src/config/site.js`).

## PWA

O `layout.js` declara `manifest: "/manifest.json"`, `appleWebApp` e ícones, e o componente `RegisterSW` registra `/service-worker.js` no carregamento da página.

> ⚠️ **Estado atual:** `public/manifest.json` e `public/service-worker.js` estão **vazios (0 bytes)** neste repositório, e os favicons referenciados no `layout.js` (`/img/logo/favicon32x32.png`, `favicon192x192.png`, `favicon180x180.png`) não existem em `public/img/logo/` (só há `missaemteresina.svg`). Para o PWA funcionar de fato, é preciso preencher o manifesto, implementar o service worker e adicionar os ícones.

## SEO

Metadata completa (title, description, canonical, Open Graph e Twitter Card em pt-BR) no layout e nas páginas; `generateMetadata` dinâmico nos detalhes (igreja, sacerdote, notícia, oração); JSON-LD no perfil do sacerdote; verificação do Google Search Console no layout. As URLs canônicas apontam para `https://missaemteresina.com.br` com barra final, preservando o padrão do site atual.

## Deploy

Qualquer hospedagem com suporte a Next.js (Vercel, Netlify ou servidor Node próprio):

1. `npm run build` e `npm run start` (ou o preset Next.js da plataforma).
2. Definir as variáveis de `.env.example` no ambiente (ao menos `NEXT_PUBLIC_SITE_URL`/`NEXT_PUBLIC_API_URL`, se diferirem da produção).
3. Garantir que a API Django aceite requisições do domínio do front (CORS) — as chamadas de leitura acontecem no servidor (Server Components), mas o `POST /contatos/` sai do navegador.

## Relação com o back-end

- **Back-end:** repositório `primeiraclassedev/Missa-em-Teresina-V2` (Django + Django REST Framework), que também mantém o site atual e o painel administrativo onde igrejas, celebrações e clérigos são cadastrados.
- Este front **não** tem banco de dados nem autenticação: é só apresentação + consumo de API.
- Mudanças de contrato da API (nomes de campos/endpoints) precisam ser refletidas em `src/services/api.js` e nos componentes que consomem os dados.

## Contribuindo

1. Crie uma branch a partir da principal.
2. Rode `npm run lint` antes de abrir o PR.
3. Mantenha a identidade visual (variáveis de `globals.css`) e os textos em pt-BR.
4. Não invente dados: se um endpoint não existe no back-end, combine a criação dele antes de consumir no front.
