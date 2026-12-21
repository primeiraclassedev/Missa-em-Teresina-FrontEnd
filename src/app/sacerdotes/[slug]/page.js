import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSacerdotePorSlug } from "@/services/api";
import { siteUrl, mediaUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import ShareButtons from "@/components/ui/ShareButtons";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import "./padre.css";

const IMAGEM_PADRAO_IGREJA = mediaUrl("/img/logo_missa_em_teresina.png");

function formatarDataBr(dataIso) {
  if (!dataIso) return null;
  const partes = dataIso.split("-");
  if (partes.length !== 3) return dataIso;
  const [ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}

function obterBadgeGrauOrdem(grauOrdem) {
  if (grauOrdem === "BISPO" || grauOrdem === "ARCEBISPO") return "Episcopado";
  if (grauOrdem === "DIACONO") return "Diaconato";
  return "Presbiterato";
}

function obterPrefixoHonorifico(sacerdote) {
  if (sacerdote.monsenhor) return "Monsenhor";
  if (sacerdote.grau_ordem === "ARCEBISPO") return "Arcebispo";
  if (sacerdote.grau_ordem === "BISPO") return "Bispo";
  if (sacerdote.grau_ordem === "DIACONO") return "Diácono";
  return "Padre";
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const sacerdote = await getSacerdotePorSlug(slug);

  if (!sacerdote) {
    return {
      title: "Sacerdote não encontrado - Missa em Teresina",
      description:
        "Encontre a lista de Sacerdotes de Teresina, informações e confira as comunidades em que eles celebram.",
    };
  }

  const titulo = `${sacerdote.nome} - Missa em Teresina`;
  const descricao = `Veja horários de missas, endereço, localização e informações do ${sacerdote.nome} em Teresina.`;
  const canonicalUrl = siteUrl(`/sacerdotes/${sacerdote.slug}/`);
  const imagemOg = mediaUrl(sacerdote.foto_url) || IMAGEM_OG_PADRAO;

  return {
    title: titulo,
    description: descricao,
    keywords: [
      sacerdote.nome,
      `missa em ${sacerdote.nome}`,
      "horários de missa em Teresina",
      "igreja católica em Teresina",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: "Missa em Teresina",
      title: titulo,
      description: descricao,
      url: canonicalUrl,
      locale: "pt_BR",
      images: [
        {
          url: imagemOg,
          width: 1200,
          height: 630,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@missaemteresina",
      title: titulo,
      description: descricao,
      images: [imagemOg],
    },
  };
}

function SacerdoteFallback() {
  return (
    <section
      className="clerigo-details section-padding"
      role="status"
      aria-live="polite"
      aria-label="Carregando informações do sacerdote"
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            marginBottom: 32,
          }}
        >
          <Skeleton height="0.85rem" width="18%" />
          <Skeleton height="2.4rem" width="55%" />
          <Skeleton height="1rem" width="40%" />
        </div>
        <div className="clerigo-grid">
          <aside className="clerigo-sidebar">
            <Skeleton height="360px" radius="var(--radius-xl)" />
          </aside>
          <div className="clerigo-main-content">
            <Skeleton height="220px" radius="var(--radius-xl)" />
            <div style={{ height: 20 }} />
            <SkeletonText lines={5} />
          </div>
        </div>
      </div>
    </section>
  );
}

async function SacerdoteConteudo({ params }) {
  const { slug } = await params;
  const sacerdote = await getSacerdotePorSlug(slug);

  if (!sacerdote) {
    notFound();
  }

  const fotoUrl = mediaUrl(sacerdote.foto_url);
  const badgeOrdem = obterBadgeGrauOrdem(sacerdote.grau_ordem);
  const prefixoHonorifico = obterPrefixoHonorifico(sacerdote);
  const tituloSobre = sacerdote.titulo || `${prefixoHonorifico} ${sacerdote.nome}`;

  const dataNascFormatada = formatarDataBr(sacerdote.data_nasc);
  const ordDiaconalFormatada = formatarDataBr(sacerdote.data_ordenacao_diaconal);
  const ordPresbiteralFormatada = formatarDataBr(
    sacerdote.data_ordenacao_presbiteral
  );
  const ordEpiscopalFormatada = formatarDataBr(
    sacerdote.data_ordenacao_episcopal
  );

  const temRedes = Boolean(
    sacerdote.instagram_url ||
      sacerdote.facebook ||
      sacerdote.youtube ||
      sacerdote.email
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: sacerdote.nome,
    honorificPrefix: prefixoHonorifico,
    url: siteUrl(`/sacerdotes/${sacerdote.slug}/`),
    ...(sacerdote.data_nasc ? { birthDate: sacerdote.data_nasc } : {}),
    ...(fotoUrl ? { image: fotoUrl } : {}),
    description: `${tituloSobre} - Membro do clero ${
      sacerdote.situacao === "ATIVO" ? "ativo" : ""
    } em Teresina, Piauí.`.trim(),
    ...(sacerdote.oficio ? { jobTitle: sacerdote.oficio } : {}),
    ...(sacerdote.email ? { email: sacerdote.email } : {}),
    ...(sacerdote.telefone ? { telephone: sacerdote.telefone } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="clerigo-page">
        {/* HERO */}
        <section className="clerigo-hero">
          <div className="container">
            <div className="clerigo-hero-wrapper">
              <div className="clerigo-hero-content">
                <Badge variant="accent" className="clerigo-badge">
                  {badgeOrdem}
                </Badge>

                <h1 className="clerigo-full-name">{sacerdote.nome}</h1>

                {sacerdote.religioso && (sacerdote.ordem || sacerdote.sigla_ordem) && (
                  <p className="clerigo-ordem">
                    {sacerdote.ordem}
                    {sacerdote.sigla_ordem ? ` (${sacerdote.sigla_ordem})` : ""}
                  </p>
                )}

                {sacerdote.oficio && (
                  <p className="clerigo-tagline">
                    <Icon name="briefcase" size={16} /> {sacerdote.oficio}
                  </p>
                )}

                <div id="igreja">
                  <ShareButtons
                    text={`Conheça ${sacerdote.nome}`}
                    twitterText={`Conheça ${sacerdote.nome}.`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DETALHES */}
        <section className="clerigo-details section-padding">
          <div className="container">
            <div className="clerigo-grid">
              {/* SIDEBAR */}
              <aside className="clerigo-sidebar">
                <div className="profile-card">
                  <div className="profile-img-container">
                    {fotoUrl ? (
                      <img
                        src={fotoUrl}
                        alt={sacerdote.nome}
                        className="profile-img"
                      />
                    ) : (
                      <div className="profile-img-placeholder">
                        <Icon name="user" size={40} aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="profile-quick-info">
                    {sacerdote.idade != null && (
                      <div className="info-row">
                        <span className="info-label">Idade</span>
                        <span className="info-value">
                          {sacerdote.idade} anos
                        </span>
                      </div>
                    )}

                    {sacerdote.idade_ministerio != null && (
                      <div className="info-row">
                        <span className="info-label">Ministério</span>
                        <span className="info-value">
                          {sacerdote.idade_ministerio} anos
                        </span>
                      </div>
                    )}

                    {sacerdote.ordem && (
                      <div className="info-row">
                        <span className="info-label">Ordem</span>
                        <span className="info-value">
                          {sacerdote.sigla_ordem || sacerdote.ordem}
                        </span>
                      </div>
                    )}
                  </div>

                  {temRedes && (
                    <div className="profile-socials">
                      {sacerdote.instagram_url && (
                        <a
                          href={sacerdote.instagram_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-icon instagram"
                          title="Instagram"
                          aria-label="Instagram (abre em nova aba)"
                        >
                          <Icon name="instagram" size={18} />
                        </a>
                      )}

                      {sacerdote.facebook && (
                        <a
                          href={sacerdote.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-icon facebook"
                          title="Facebook"
                          aria-label="Facebook (abre em nova aba)"
                        >
                          <Icon name="facebook" size={18} />
                        </a>
                      )}

                      {sacerdote.youtube && (
                        <a
                          href={sacerdote.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-icon youtube"
                          title="YouTube"
                          aria-label="YouTube (abre em nova aba)"
                        >
                          <Icon name="youtube" size={18} />
                        </a>
                      )}

                      {sacerdote.email && (
                        <a
                          href={`mailto:${sacerdote.email}`}
                          className="social-icon mail"
                          title="E-mail"
                          aria-label="Enviar e-mail"
                        >
                          <Icon name="mail" size={18} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </aside>

              {/* CONTEÚDO PRINCIPAL */}
              <div className="clerigo-main-content">
                <article className="content-block">
                  <h2 className="block-title">Sobre {tituloSobre}</h2>
                  <div className="bio-text">
                    {sacerdote.biografia && sacerdote.biografia.trim() !== "" ? (
                      <p>{sacerdote.biografia}</p>
                    ) : (
                      <p className="text-muted">
                        Biografia em processo de atualização.
                      </p>
                    )}
                  </div>
                </article>

                <div className="sacramental-grid">
                  {dataNascFormatada && (
                    <div className="sacramental-card">
                      <Icon name="cake" size={22} aria-hidden="true" />
                      <div>
                        <strong>Nascimento</strong>
                        <span>{dataNascFormatada}</span>
                      </div>
                    </div>
                  )}

                  {ordDiaconalFormatada && (
                    <div className="sacramental-card">
                      <Icon name="cross" size={22} aria-hidden="true" />
                      <div>
                        <strong>Ord. Diaconal</strong>
                        <span>{ordDiaconalFormatada}</span>
                      </div>
                    </div>
                  )}

                  {ordPresbiteralFormatada && (
                    <div className="sacramental-card">
                      <Icon name="praying" size={22} aria-hidden="true" />
                      <div>
                        <strong>Ord. Presbiteral</strong>
                        <span>{ordPresbiteralFormatada}</span>
                      </div>
                    </div>
                  )}

                  {ordEpiscopalFormatada && (
                    <div className="sacramental-card">
                      <Icon name="crown" size={22} aria-hidden="true" />
                      <div>
                        <strong>Ord. Episcopal</strong>
                        <span>{ordEpiscopalFormatada}</span>
                      </div>
                    </div>
                  )}
                </div>

                {Array.isArray(sacerdote.igrejas) &&
                  sacerdote.igrejas.length > 0 && (
                    <section className="celebration-section">
                      <h2 className="block-title">Onde Celebra</h2>
                      <div className="church-cards-grid">
                        {sacerdote.igrejas.map((igreja) => {
                          const igrejaImg =
                            mediaUrl(igreja.imagem_url) ||
                            IMAGEM_PADRAO_IGREJA;

                          return (
                            <Link
                              key={igreja.id}
                              href={`/igrejas/${igreja.slug}`}
                              className="church-mini-card"
                            >
                              <div className="church-mini-img">
                                <img
                                  src={igrejaImg}
                                  alt={igreja.nome}
                                  loading="lazy"
                                />
                              </div>
                              <div className="church-mini-body">
                                <span className="church-bairro">
                                  {igreja.bairro}
                                </span>
                                <h3 className="church-title">{igreja.nome}</h3>
                                <span className="btn-link">
                                  Ver Horários{" "}
                                  <Icon name="arrowRight" size={14} />
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </section>
                  )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default function DetalheSacerdotePage({ params }) {
  return (
    <Suspense fallback={<SacerdoteFallback />}>
      <SacerdoteConteudo params={params} />
    </Suspense>
  );
}
