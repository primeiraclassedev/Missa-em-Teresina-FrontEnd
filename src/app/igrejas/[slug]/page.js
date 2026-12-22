import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIgrejaPorSlug, getCelebracoesPorIgreja, getIgrejas } from "@/services/api";
import { siteUrl, mediaUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ShareButtons from "@/components/ui/ShareButtons";
import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";
import "./igreja.css";

function formatarHorario(horario) {
  if (!horario) return "";
  const [hora, minuto] = horario.split(":");
  if (!minuto || minuto === "00") {
    return `${hora}h`;
  }
  return `${hora}h${minuto}`;
}

function agruparCelebracoes(celebracoes) {
  const categoriasMap = new Map();

  for (const item of celebracoes) {
    const categoriaTitulo = item.categoria_display || item.categoria || "Outros";
    const subtitulo = item.nome || categoriaTitulo;
    const recorrencia =
      item.descricao_recorrencia || item.dia_display || item.recorrencia_display || "";
    const ehDomingo = item.dia === "domingo";
    const horarioFormatado = formatarHorario(item.horario_inicio);

    if (!categoriasMap.has(categoriaTitulo)) {
      categoriasMap.set(categoriaTitulo, new Map());
    }

    const linhasMap = categoriasMap.get(categoriaTitulo);
    const chaveLinha = `${subtitulo}||${recorrencia}`;

    if (!linhasMap.has(chaveLinha)) {
      linhasMap.set(chaveLinha, {
        nome: subtitulo,
        recorrencia,
        ehDomingo,
        exigeAgendamento: Boolean(item.exige_agendamento),
        horarios: [],
      });
    }

    const linha = linhasMap.get(chaveLinha);
    if (horarioFormatado && !linha.horarios.includes(horarioFormatado)) {
      linha.horarios.push(horarioFormatado);
    }
    if (item.exige_agendamento) {
      linha.exigeAgendamento = true;
    }
  }

  return Array.from(categoriasMap.entries())
    .sort(([a], [b]) => a.localeCompare(b, "pt-BR"))
    .map(([categoria, linhasMap]) => ({
      categoria,
      linhas: Array.from(linhasMap.values()),
    }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const igreja = await getIgrejaPorSlug(slug);

  if (!igreja) {
    return {
      title: "Igreja não encontrada - Missa em Teresina",
      description:
        "Encontre horários de missas, igrejas, confissões e celebrações católicas em Teresina.",
    };
  }

  const bairro = igreja.bairro ? ` (${igreja.bairro})` : "";
  const titulo = `${igreja.nome}${bairro}: horários de missa | Missa em Teresina`;
  const descricao = `Horários de missa e celebrações da ${igreja.nome}${igreja.bairro ? `, no bairro ${igreja.bairro}` : ""}, em ${igreja.cidade || "Teresina"} (PI). Endereço, telefone, como chegar e padres responsáveis.`;
  const canonicalUrl = siteUrl(`/igrejas/${igreja.slug}/`);
  const imagemOg = mediaUrl(igreja.imagem_url) || IMAGEM_OG_PADRAO;

  return {
    title: titulo,
    description: descricao,
    keywords: [
      igreja.nome,
      `missa em ${igreja.nome}`,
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

function IgrejaFallback() {
  return (
    <section
      className="church-details section-padding"
      role="status"
      aria-live="polite"
      aria-label="Carregando informações da igreja"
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
          <Skeleton height="2.6rem" width="60%" />
          <Skeleton height="1rem" width="45%" />
        </div>
        <div className="church-main-grid">
          <div className="church-info-column">
            <Skeleton height="320px" radius="var(--radius-xl)" />
          </div>
          <div className="church-schedule-column">
            <Skeleton height="320px" radius="var(--radius-xl)" />
          </div>
        </div>
      </div>
    </section>
  );
}

async function IgrejaConteudo({ params }) {
  const { slug } = await params;

  const [igreja, celebracoes] = await Promise.all([
    getIgrejaPorSlug(slug),
    getCelebracoesPorIgreja(slug),
  ]);

  if (!igreja) {
    notFound();
  }

  const gruposCelebracoes = agruparCelebracoes(celebracoes);

  // Igrejas próximas (links internos + ajuda quem não achou horário aqui)
  let igrejasProximas = [];
  if (igreja.latitude != null && igreja.longitude != null) {
    const { results } = await getIgrejas({
      latitude: igreja.latitude,
      longitude: igreja.longitude,
    });
    igrejasProximas = results
      .filter((i) => i.slug !== igreja.slug)
      .slice(0, 4);
  }

  const missasDomingo = celebracoes
    .filter((c) => c.dia === "domingo" && (c.categoria || "").includes("missa"))
    .map((c) => formatarHorario(c.horario_inicio))
    .filter(Boolean);
  const horariosDomingo = [...new Set(missasDomingo)].sort();

  const tipoLabel = igreja.paroquia
    ? "Paróquia"
    : igreja.capela
    ? "Capela"
    : "Igreja";

  const imagemUrl = mediaUrl(igreja.imagem_url);
  const temCoordenadas =
    igreja.latitude !== null &&
    igreja.longitude !== null &&
    igreja.latitude !== undefined &&
    igreja.longitude !== undefined;

  const temRedesSociais = Boolean(
    igreja.instagram_url ||
      igreja.facebook ||
      igreja.whatsapp_url ||
      igreja.youtube ||
      igreja.site
  );

  // Sem openingHoursSpecification: horário de missa não é horário de
  // funcionamento do local (semanticamente incorreto no schema).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PlaceOfWorship",
    name: igreja.nome,
    description: `Horários de missas e celebrações na ${igreja.nome} - Bairro ${igreja.bairro}, ${igreja.cidade}-PI.`,
    url: siteUrl(`/igrejas/${igreja.slug}/`),
    address: {
      "@type": "PostalAddress",
      streetAddress: igreja.endereco,
      addressLocality: igreja.cidade || "Teresina",
      addressRegion: "PI",
      addressCountry: "BR",
    },
    ...(imagemUrl ? { image: imagemUrl } : {}),
    ...(temCoordenadas
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: igreja.latitude,
            longitude: igreja.longitude,
          },
        }
      : {}),
    ...(igreja.telefone ? { telephone: igreja.telefone } : {}),
    ...([igreja.instagram_url, igreja.facebook, igreja.youtube].filter(Boolean).length
      ? { sameAs: [igreja.instagram_url, igreja.facebook, igreja.youtube].filter(Boolean) }
      : {}),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Igrejas em Teresina", item: siteUrl("/igrejas/") },
      { "@type": "ListItem", position: 3, name: igreja.nome, item: siteUrl(`/igrejas/${igreja.slug}/`) },
    ],
  };

  const heroStyle = imagemUrl
    ? {
        backgroundImage: `linear-gradient(rgba(12, 32, 54, 0.75), rgba(12, 32, 54, 0.75)), url('${imagemUrl}')`,
      }
    : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* HERO DA IGREJA */}
      <section className="church-hero" style={heroStyle}>
        <div className="container">
          <div className="church-hero-content">
            <Badge variant="accent" className="church-category">
              {tipoLabel}
            </Badge>

            <h1 className="church-name">{igreja.nome}</h1>

            <div className="church-location-brief">
              <p>
                {igreja.endereco}
                {igreja.bairro ? ` - ${igreja.bairro}` : ""}
                {igreja.cidade ? ` | ${igreja.cidade}` : ""}
              </p>
            </div>

            {igreja.maps && (
              <div className="church-hero-actions">
                <Button
                  href={igreja.maps}
                  external
                  icon={<Icon name="mapPin" size={18} />}
                >
                  Ver no Google Maps
                </Button>
              </div>
            )}

            <div id="igreja">
              <ShareButtons
                text={`Conheça a ${igreja.nome}`}
                twitterText={`Conheça a ${igreja.nome}.`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* DETALHES DA IGREJA */}
      <section className="church-details section-padding">
        <div className="container">
          <p className="church-intro">
            A {igreja.nome} fica {igreja.endereco ? `na ${igreja.endereco}` : "em Teresina"}
            {igreja.bairro ? `, no bairro ${igreja.bairro}` : ""}, em {igreja.cidade || "Teresina"} (PI).
            {horariosDomingo.length > 0
              ? ` Aos domingos, as missas são às ${horariosDomingo.join(", ")}.`
              : ""}{" "}
            Confira abaixo os horários de missas e celebrações da semana, os
            padres responsáveis e como chegar. Os horários podem mudar em
            festas e feriados; em caso de dúvida, confirme com a paróquia
            {igreja.telefone ? ` pelo telefone ${igreja.telefone}` : ""}.
          </p>
          <div className="church-main-grid">
            {/* COLUNA ESQUERDA: INFORMAÇÕES E REDES */}
            <div className="church-info-column">
              <div className="info-card">
                <h3>Sobre a {tipoLabel}</h3>

                {Array.isArray(igreja.clerigos) && igreja.clerigos.length > 0 && (
                  <div className="info-item">
                    <span className="info-icon" aria-hidden="true">
                      <Icon name="praying" size={20} />
                    </span>

                    <div className="clerigos-block">
                      <strong>Padre(s) Responsável(is)</strong>

                      <div className="clerigos-list">
                        {igreja.clerigos.map((clerigo) => (
                          <Link
                            key={clerigo.id}
                            href={`/sacerdotes/${clerigo.slug}`}
                            className="clerigo-item"
                          >
                            <span className="clerigo-name">{clerigo.nome}</span>
                            <span className="clerigo-action">
                              Ver <Icon name="chevronRight" size={14} />
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {igreja.telefone && (
                  <div className="info-item">
                    <span className="info-icon" aria-hidden="true">
                      <Icon name="phone" size={20} />
                    </span>
                    <div>
                      <strong>Telefone(s)</strong>
                      <p>{igreja.telefone}</p>
                    </div>
                  </div>
                )}

                <div className="info-item">
                  <span className="info-icon" aria-hidden="true">
                    <Icon name="church" size={20} />
                  </span>
                  <div>
                    <strong>Endereço</strong>
                    <p>
                      {igreja.endereco}
                      {igreja.bairro ? ` - ${igreja.bairro}` : ""}
                      {igreja.cidade ? `, ${igreja.cidade}` : ""}
                    </p>
                  </div>
                </div>

                {igreja.email && (
                  <div className="info-item">
                    <span className="info-icon" aria-hidden="true">
                      <Icon name="mail" size={20} />
                    </span>
                    <div>
                      <strong>E-mail</strong>
                      <p>
                        <a href={`mailto:${igreja.email}`}>{igreja.email}</a>
                      </p>
                    </div>
                  </div>
                )}

                <div className="info-item">
                  <span className="info-icon" aria-hidden="true">
                    <Icon name="door" size={20} />
                  </span>
                  <div>
                    <strong>Aberta ao público</strong>
                    <p>{igreja.aberta_ao_publico ? "Sim" : "Não"}</p>
                  </div>
                </div>
              </div>

              {temRedesSociais && (
                <div className="social-links-container">
                  <h3>Canais Oficiais</h3>

                  <div className="social-buttons-grid">
                    {igreja.instagram_url && (
                      <a
                        href={igreja.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn instagram"
                        aria-label="Instagram (abre em nova aba)"
                      >
                        <Icon name="instagram" size={26} />
                      </a>
                    )}

                    {igreja.facebook && (
                      <a
                        href={igreja.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn facebook_meta"
                        aria-label="Facebook (abre em nova aba)"
                      >
                        <Icon name="facebook" size={26} />
                      </a>
                    )}

                    {igreja.whatsapp_url && (
                      <a
                        href={igreja.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn whatsapp"
                        aria-label="WhatsApp (abre em nova aba)"
                      >
                        <Icon name="whatsapp" size={26} />
                      </a>
                    )}

                    {igreja.youtube && (
                      <a
                        href={igreja.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn youtube"
                        aria-label="YouTube (abre em nova aba)"
                      >
                        <Icon name="youtube" size={26} />
                      </a>
                    )}

                    {igreja.site && (
                      <a
                        href={igreja.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn site"
                        aria-label="Site oficial (abre em nova aba)"
                      >
                        <Icon name="globe" size={26} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* COLUNA DIREITA: HORÁRIOS E MAPA */}
            <div className="church-schedule-column">
              <div className="schedule-container">
                <div className="schedule-header">
                  <Icon name="clock" size={22} aria-hidden="true" />
                  <h2>Horários das Celebrações</h2>
                </div>

                {gruposCelebracoes.length > 0 ? (
                  gruposCelebracoes.map((grupo) => (
                    <div className="schedule-group" key={grupo.categoria}>
                      <div className="group-title">
                        <span className="gold-dot"></span>
                        <h3>{grupo.categoria}</h3>
                      </div>

                      <div className="schedule-list">
                        {grupo.linhas.map((linha, index) => (
                          <div
                            className={`schedule-row ${linha.ehDomingo ? "highlight" : ""}`}
                            key={`${grupo.categoria}-${linha.nome}-${linha.recorrencia}-${index}`}
                          >
                            <span>
                              <small>{linha.nome}</small>
                              <br />
                              <small>{linha.recorrencia}</small>
                              {linha.exigeAgendamento && (
                                <>
                                  <br />
                                  <small>(Exige agendamento)</small>
                                </>
                              )}
                            </span>

                            <strong>{linha.horarios.join(", ")}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="schedule-empty">
                    Ainda não há horários de celebrações cadastrados para esta igreja.
                  </p>
                )}

                {temCoordenadas && (
                  <div className="church-map-container">
                    <h3>Localização</h3>

                    <iframe
                      src={`https://maps.google.com/maps?q=${igreja.latitude},${igreja.longitude}&z=17&output=embed`}
                      width="100%"
                      height="260"
                      allowFullScreen
                      loading="lazy"
                      title={`Mapa da ${igreja.nome}`}
                    ></iframe>

                    {igreja.maps && (
                      <Button
                        href={igreja.maps}
                        external
                        fullWidth
                        icon={<Icon name="navigation" size={16} />}
                      >
                        Como chegar
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {igrejasProximas.length > 0 && (
            <div className="church-nearby">
              <h2>Igrejas próximas</h2>
              <ul>
                {igrejasProximas.map((proxima) => (
                  <li key={proxima.slug}>
                    <Link href={`/igrejas/${proxima.slug}/`}>
                      {proxima.nome}
                      {proxima.bairro ? ` — ${proxima.bairro}` : ""}
                    </Link>
                    {proxima.distancia_km != null
                      ? ` (${proxima.distancia_km.toFixed(1).replace(".", ",")} km)`
                      : ""}
                  </li>
                ))}
              </ul>
              <p>
                Veja também as <Link href="/missa-hoje/">missas de hoje em Teresina</Link>{" "}
                e as <Link href="/missa-domingo/">missas de domingo</Link> em toda a cidade.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function DetalheIgrejaPage({ params }) {
  return (
    <Suspense fallback={<IgrejaFallback />}>
      <IgrejaConteudo params={params} />
    </Suspense>
  );
}
