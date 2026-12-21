# PRD — Front-End do Missa em Teresina

> **Como ler este documento:** itens marcados com **[código]** descrevem o comportamento real observado no repositório `Missa-em-Teresina-FrontEnd` (leitura do código atualizada em 21/12/2026, commit “ajustes no missa em teresina”). Itens marcados com **[sugestão]** são propostas ainda não implementadas. Nada aqui deve ser lido como funcionalidade existente sem a marca **[código]**.

## 1. Visão e problema

**[código]** O Missa em Teresina é uma plataforma gratuita e voluntária que reúne, num só lugar, igrejas, horários de missas e celebrações, sacerdotes e conteúdo de espiritualidade de Teresina (PI) — hoje exibindo centenas de igrejas e celebrações cadastradas no back-end.

**Problema:** horários de missa em Teresina estão espalhados em redes sociais de paróquias, grupos de WhatsApp e boca a boca. Quem chega à cidade, mudou de bairro ou quer uma missa em horário específico não tem uma fonte única, pesquisável e atualizada.

**Visão do front-end:** ser a vitrine pública rápida e acolhedora dessa base — encontrar a próxima missa (idealmente a mais perto) em segundos, pelo celular, sem cadastro e sem custo.

## 2. Público

- **[código — inferido da interface]** Fiéis católicos de Teresina de todas as idades, majoritariamente no celular, incluindo pessoas com pouca familiaridade digital: navegação simples no header (Início, Igrejas, Celebrações, Notícias, Contato), textos em pt-BR, botões de compartilhamento por WhatsApp/Facebook/X/Telegram nas páginas de detalhe.
- **[código]** Visitantes de fora da cidade buscando missa perto de onde estão (geolocalização em igrejas/celebrações).
- **[código]** Quem quer acompanhar a vida da Igreja local: notícias da Arquidiocese, liturgia diária, santo do dia, orações e exame de consciência.

## 3. Objetivos

1. **[código]** Permitir encontrar igrejas e celebrações por busca, filtros e proximidade.
2. **[código]** Mostrar as próximas missas já na home, sem o usuário precisar procurar.
3. **[código]** Dar visibilidade ao clero local (perfil de sacerdotes) e às notícias da Arquidiocese.
4. **[código]** Oferecer conteúdo de espiritualidade (liturgia, santo do dia, orações, exame de consciência) que traga retorno recorrente.
5. **[código]** Receber correções e mensagens da comunidade pelo formulário de contato.
6. **[código]** Capturar buscas de intenção local (“missa hoje Teresina”, “missa domingo”, “confissão Teresina”) com páginas próprias indexáveis, em vez de URLs com parâmetro de filtro.
7. **[sugestão]** Medir uso (buscas, cliques em “como chegar”/compartilhar) para priorizar melhorias — hoje não há analytics no código.

## 4. Escopo atual por página/rota

### 4.1 Home — `/` **[código]**
- Hero, atalhos rápidos (QuickLinks), seção “Próximas missas” carregada no servidor com `Suspense` (fallback com lista vazia), seção sobre com quantidades vindas da API e seção de contato.
- Próximas missas: `GET /api/celebracoes/missas_proximas_por_perto/`, espera `{ resultados: [...] }`, mapeadas para cards por `utils/formatarMissa.js` (inclui link de rota no Google Maps a partir de lat/lon).
- Quantidades: `GET /api/quantidades/`; em falha, fallback fixo 246 igrejas / 951 celebrações / 100 sacerdotes.
- Observação: existe um componente `AutoLocation.jsx` (geolocalização automática escrevendo `lat`/`lon` na URL), mas ele **não é usado** em nenhuma página hoje.

### 4.2 Igrejas — `/igrejas` e `/igrejas/[slug]` **[código]**
- Lista paginada no servidor; busca por nome (`?search=`); botão de localização no componente de busca que pede geolocalização do navegador e recarrega com `?lat=&lon=`, repassados à API como `latitude`/`longitude` para ordenação por proximidade.
- Cards com foto, nome e bairro; imagens relativas resolvidas por `mediaUrl()` contra `MEDIA_BASE_URL` (configurável via env, ver seção 7).
- Detalhe: dados da igreja + celebrações (`/igrejas/<slug>/celebracoes/`), botões de compartilhar; 404 da API vira “não encontrado”; metadata dinâmica; JSON-LD `PlaceOfWorship` (endereço, geo, telefone, imagem) **sem** `openingHoursSpecification` — horário de missa não é horário de funcionamento do local.

### 4.3 Celebrações — `/celebracoes` **[código]**
- Filtros refletidos na URL: `dia`, `categoria`, `bairro`, `horario_inicio`, página e geolocalização (`lat`/`lng`, com botão no filtro).
- As opções de filtro vêm da própria API (`opcoes_filtros`: dias, categorias, bairros) e a resposta traz `filtros_aplicados`; paginação com `total_pages`/`current_page`.
- Header linka também para `/celebracoes?categoria=missa` (atalho “Missas”).

### 4.4 Páginas de intenção — `/missa-hoje`, `/missa-domingo`, `/confissao` **[código]**
- Três rotas SEO que reusam a listagem de celebrações pelo componente compartilhado `CelebracoesIntencao` (card, paginação e CSS de `/celebracoes`), cada uma com metadata/canonical próprios, texto introdutório, links internos relacionados e FAQ visível com JSON-LD `FAQPage`.
- `/missa-hoje`: title dinâmico com dia da semana e data em America/Fortaleza (`connection()` por requisição); filtro `dia=<hoje>&categoria=missa`.
- `/missa-domingo`: filtro `dia=domingo&categoria=missa`.
- `/confissao`: filtro `categoria=confissao`, linkando o exame de consciência. **[lacuna de conteúdo]** A API responde, mas com **zero registros** de confissão cadastrados até 21/12/2026 — a página abre com estado vazio gracioso e só ganha valor de busca quando houver horários cadastrados no back-end (ou o filtro for conferido).
- Descoberta interna: header (link “Missa Hoje” + CTA), hero da home e footer linkam para as páginas de intenção; redirects permanentes das rotas antigas (`/missas`, `/confissoes`) apontam para elas.

### 4.5 Sacerdotes — `/sacerdotes` e `/sacerdotes/[slug]` **[código]**
- Lista paginada com busca (`?q=`); resposta esperada inclui `total_pages`, `current_page`, `busca`, `existem_clerigos` e `mensagem`.
- Perfil com foto, título, dados do clérigo, compartilhamento e JSON-LD (schema.org); metadata dinâmica.

### 4.6 Notícias — `/noticias` e `/noticias/[id]` **[código]**
- Fonte: **WordPress REST da Arquidiocese de Teresina** (`arquidiocesedeteresina.org.br/wp-json/wp/v2/posts`), últimas 12 matérias com imagem destacada (`_embed`); detalhe por `posts/<id>` com conteúdo HTML tratado (entidades decodificadas, data formatada em pt-BR/America/Fortaleza).
- Erro de carga mostra mensagem amigável; link para a categoria de notícias no site da Arquidiocese. Lista e detalhe com **`noindex, follow`** e fora do sitemap, por serem republicação integral da Arquidiocese. Notícia sem foto usa o placeholder local `/img/igreja-placeholder.webp`.

### 4.7 Liturgia — `/liturgia` **[código]**
- Fonte: **API externa** `https://liturgia.up.railway.app/v2/` (data opcional via `?data=AAAA-MM-DD`, convertida para `?dia=&mes=&ano=`).
- Componentes próprios de leitura/sidebar/hero; falha retorna `null` e a página exibe estado vazio.

### 4.8 Santo do dia — `/santo-do-dia` **[código]**
- `GET /api/santo-do-dia/` ou `/api/santo-do-dia/<data>/` conforme `?data=`; compartilhamento; 404 vira estado vazio.

### 4.9 Orações — `/oracoes` e `/oracoes/[slug]` **[código]**
- Dados **locais**: `src/data/oracoes.json` com 118 orações em 4 categorias (Orações diversas 62, Orações comuns 38, Comunhão 12, Jaculatórias 6), algumas com URL de origem registrada.
- Filtro por categoria e paginação de 9 por página, tudo em memória via `services/oracoes.js`; detalhe por slug com metadata dinâmica.

### 4.10 Exame de consciência — `/exame-de-consciencia` **[código]**
- Interativo e local: perguntas por mandamento (`src/data/exameData.js`), o usuário marca o que se aplica e o componente gera um roteiro de confissão (`ConfessionScript`) com as afirmações correspondentes; botões de compartilhamento.

### 4.11 Quem somos — `/quem-somos` **[código]**
- Página institucional estática com metadata própria.

### 4.12 Contato — `/contato` e seção na home **[código]**
- Formulário (nome, e-mail, telefone, mensagem) com `POST /api/contatos/` direto do navegador; exibe sucesso e erros de validação retornados pela API (formato DRF, incluindo erros por campo).

## 5. Requisitos funcionais

| # | Requisito | Estado |
|---|---|---|
| RF01 | Listar igrejas com paginação e busca por nome | [código] |
| RF02 | Ordenar igrejas/celebrações por proximidade usando geolocalização do navegador, somente após ação do usuário | [código] (botões em igrejas e celebrações) |
| RF03 | Exibir detalhe da igreja com suas celebrações e compartilhamento | [código] |
| RF04 | Filtrar celebrações por dia, categoria, bairro e horário, com filtros na URL | [código] |
| RF05 | Mostrar próximas missas na home sem interação do usuário | [código] |
| RF06 | Listar/buscar sacerdotes e exibir perfil individual | [código] |
| RF07 | Exibir notícias recentes da Arquidiocese e matéria completa | [código] |
| RF08 | Exibir liturgia diária e santo do dia, com escolha de data | [código] |
| RF09 | Listar orações por categoria e exibir texto completo | [código] |
| RF10 | Exame de consciência interativo gerando roteiro de confissão | [código] |
| RF11 | Enviar mensagem de contato para a equipe, com validação e erro real da API | [código] |
| RF12 | Compartilhar igreja/sacerdote/santo/exame por WhatsApp, Facebook, X e Telegram | [código] |
| RF13 | Nenhuma área logada: todo o conteúdo é público e sem cadastro | [código] |
| RF14 | Busca de igrejas por bairro como filtro dedicado (hoje bairro só aparece via busca textual e em celebrações) | [sugestão] |
| RF15 | Mapa de igrejas (o back-end V2 tem endpoint `mapa/`, o front não usa) | [sugestão] |
| RF16 | Páginas de intenção `/missa-hoje`, `/missa-domingo` e `/confissao` com metadata própria, FAQ e links internos | [código] (confissão aguardando cadastro de horários) |
| RF17 | Sitemap dinâmico e robots gerados pelo front; redirects permanentes das rotas antigas | [código] |
| RF18 | PWA instalável com manifesto, ícones e service worker network-first | [código] |
| RF19 | Páginas programáticas por bairro (ex.: missas/igrejas por bairro) sem conteúdo fino | [sugestão] |

## 6. Requisitos não funcionais

- **Responsivo/mobile-first [código]:** CSS por página com layout adaptável; header fixo (`sticky`).
- **SEO [código]:** metadata completa por página (title, description, canonical com barra final, Open Graph com banners 1200×630 próprios em `public/img/logo/`, Twitter Card), `generateMetadata` nos detalhes e nas páginas de intenção, JSON-LD (`PlaceOfWorship` na igreja sem `openingHoursSpecification`, sacerdote, `FAQPage` nas intenções), verificação do Search Console, `trailingSlash: true`, redirects 308 das rotas antigas, host consistente sem `www`, notícias com `noindex, follow`. **Sitemap dinâmico** (`src/app/sitemap.js`: estáticas + igrejas/sacerdotes via API + 118 orações, notícias fora, fallback sem API) e **robots** (`src/app/robots.js`) gerados pelo front. **[pendente de deploy]** Enviar o sitemap no Search Console/Bing e o redirect `www` → sem `www` só existem após a publicação.
- **Performance/cache [código]:** Server Components com ISR via `next: { revalidate }` por tipo de dado — 120s celebrações, 300s listas/próximas missas, 600s detalhes/notícias, 3600s quantidades/liturgia/santo. `cacheComponents` e `partialPrefetching` ligados no `next.config.mjs`.
- **PWA [código]:** manifesto válido (`public/manifest.json`, standalone, ícones 192/512 incl. maskable), favicons reais em `public/img/logo/` e service worker mínimo network-first para páginas (horário fresco; cache só como reserva offline) e cache-first para assets estáticos/imagens. **[observação]** Ícones duplicados entre `src/app/` e `public/img/logo/`; placeholder de notícia `.webp` pesado (~579 KB) e banners/imagens grandes sem compressão; projeto ainda **não usa `next/image`**.
- **Acessibilidade [parcial]:** `lang="pt-br"`, `role="alert"` em erros de lista, textos alternativos onde há imagem de conteúdo; **[sugestão]** auditoria formal (contraste, foco visível, navegação por teclado) — não há evidência dela no código.
- **Identidade [código]:** design system em tokens CSS (`:root` em `globals.css` — paleta azul-noite `#0C2036`/azul `#1E3A5F`/dourado `#D4A72C`/creme `#F4F1E8`, superfícies, textos, feedback, cores litúrgicas, tipografia, espaçamentos, raios, sombras), Playfair Display + Inter, logo própria. Componentes devem consumir `var(--...)` em vez de valores literais.
- **Resiliência [código]:** toda leitura tem fallback (lista vazia + mensagem, `null`, ou valores fixos em quantidades) — a página não quebra se uma API cair.

## 7. Integrações e contratos esperados

Base: `NEXT_PUBLIC_API_URL` (padrão `https://missaemteresina.com.br/api`), camada única em `src/services/api.js`, com URLs/endpoints centralizados em `src/config/site.js` e configuráveis pelas variáveis de `.env.example` (site, mídia, API, liturgia, WordPress). **Endpoints da API Django conferidos respondendo em produção em 20/12/2026**, incluindo `missas_proximas_por_perto/`, lista `celebracoes/` com filtros e lista `clerigos/`.

| Integração | Endpoint | Contrato esperado pelo front |
|---|---|---|
| Quantidades | `GET /quantidades/` | `{ igrejas, celebracoes, sacerdotes }`; fallback fixo 246/951/100 |
| Próximas missas | `GET /celebracoes/missas_proximas_por_perto/` | `{ resultados: [...] }` |
| Igrejas | `GET /igrejas/?page&search&latitude&longitude` | Paginado DRF (`count/next/previous/results`) |
| Igreja | `GET /igrejas/<slug>/` + `/celebracoes/` | Objeto da igreja; lista de celebrações |
| Celebrações | `GET /celebracoes/?page&dia&categoria&bairro&horario_inicio&lat&lng` | Paginado + `total_pages`, `current_page`, `filtros_aplicados`, `opcoes_filtros`. Também alimenta as páginas de intenção (`dia`/`categoria` fixos); `categoria=confissao` hoje retorna `count: 0` |
| Sacerdotes | `GET /clerigos/?page&q` | Paginado + `total_pages`, `busca`, `existem_clerigos`, `mensagem` |
| Sacerdote | `GET /clerigos/<slug>/` | Objeto do clérigo |
| Santo do dia | `GET /santo-do-dia/[<data>/]` | Objeto do santo ou 404 |
| Contato | `POST /contatos/` | JSON `{nome, email, telefone, mensagem}`; erros em formato DRF |
| Notícias | WP REST `posts` / `posts/<id>` com `_embed` | `title.rendered`, `excerpt.rendered`, `content.rendered`, mídia destacada |
| Liturgia | `liturgia.up.railway.app/v2/?dia&mes&ano` | JSON da liturgia do dia |
| Mídia | `MEDIA_BASE_URL` + caminho relativo | Configurável via `NEXT_PUBLIC_MEDIA_URL` (padrão: URL do site), resolvido por `mediaUrl()` |

## 8. Fora de escopo

- **[código]** Cadastro/login de usuários, favoritos, comentários e qualquer área administrativa (o cadastro de dados é no back-end Django).
- **[código]** Pagamentos/doações dentro do site.
- **[código]** Aplicativo nativo (a experiência mobile é o site/PWA).
- **[sugestão]** Notificações push e modo offline completo — o service worker atual é mínimo (network-first), sem push nem sincronização.

## 9. Riscos e lacunas encontrados no código

1. **Confissão sem conteúdo:** o endpoint existe e responde, mas `categoria=confissao` retorna zero registros — `/confissao/` abre vazia e fina para busca até cadastrar horários de confissão no back-end (começar por Catedral/paróquias centrais) ou conferir se estão cadastrados sob outra categoria.
2. **Deploy ainda não virado [plano, não fato]:** a publicação prevista é front na Vercel em `missaemteresina.com.br` (www → sem www) com o Django permanecendo na VPS em `api.missaemteresina.com.br`. Até lá, domínio e API seguem na VPS; na virada, atenção a `NEXT_PUBLIC_API_URL`, `/media/` acessível, admin no subdomínio e envio do sitemap no Search Console/Bing.
3. **Imagens pesadas, sem `next/image` e fallback hardcoded:** placeholder de notícia `.webp` ~579 KB, banners OG de até ~532 KB, São Carlos Acutis ~852 KB e logo SVG de 246 KB ainda no repo; sem otimização automática, o peso vai direto para o celular — comprimir/redimensionar e avaliar `next/image` onde for troca segura **[sugestão]**. O fallback de quantidades (246/951/100) pode ficar defasado e mascarar queda da API; URLs/mídia já são configuráveis via env, mas os padrões apontam para produção.
4. **Dependências externas sem contrato:** liturgia em `liturgia.up.railway.app` (serviço de terceiros, sem SLA conhecido) e notícias dependentes do WordPress da Arquidiocese continuar com a REST API pública.
5. **Componente morto:** `AutoLocation.jsx` existe mas não é usado; geolocalização hoje só por botão em igrejas/celebrações.
6. **Sem testes automatizados** nem CI visível no repositório; **sem analytics** (nenhum gtag/Plausible/Umami no código) — métricas da seção 10 seguem sem instrumentação. Páginas por bairro (RF19) também não existem.
7. **Conteúdo local versionado:** orações (118) e exame de consciência só mudam com deploy; algumas orações registram URL de origem de terceiros — manter a atribuição ao editar.
8. **Font Awesome via CDN** no layout: se o CDN cair, ícones somem; considerar hospedar localmente. **[sugestão]**

## 10. Métricas de sucesso **[sugestão]**

- Buscas de igrejas/celebrações por semana e taxa de busca com resultado.
- Cliques em “como chegar”/rota e em compartilhamento (WhatsApp) nas páginas de detalhe.
- Retorno semanal às páginas de liturgia/santo do dia (hábito).
- Mensagens de contato com correções de horário recebidas e tempo até a correção no back-end.
- Core Web Vitals mobile (LCP/CLS) das páginas de lista e detalhe.
- Erros de API por endpoint monitorados no servidor; indexação e impressões das páginas de intenção (`/missa-hoje/`, `/missa-domingo/`, `/confissao/`) no Search Console após o deploy.
