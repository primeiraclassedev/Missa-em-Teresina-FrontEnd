import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIgrejaPorSlug, getCelebracoesPorIgreja } from "@/services/api";
import CompartilharIgreja from "@/components/igrejas/CompartilharIgreja";
import "./igreja.css";
import "./share-buttons.css";

const MEDIA_BASE_URL = "https://missaemteresina.com.br";
const IMAGEM_PADRAO_OG = `${MEDIA_BASE_URL}/static/img/logo/logo_1200x630.png`;

function resolverUrlImagem(url) {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${MEDIA_BASE_URL}${url}`;
  return `${MEDIA_BASE_URL}/${url}`;
}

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

  const titulo = `${igreja.nome} - Missa em Teresina`;
  const descricao = `Veja horários de missas, endereço, localização e informações da ${igreja.nome} em ${igreja.cidade || "Teresina"}.`;
  const canonicalUrl = `${MEDIA_BASE_URL}/igrejas/${igreja.slug}/`;
  const imagemOg = resolverUrlImagem(igreja.imagem_url) || IMAGEM_PADRAO_OG;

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
    <section className="church-details section-padding">
      <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
        <p>Carregando informações da igreja...</p>
      </div>
    </section>
  );
}

const DIAS_SCHEMA = {
  domingo: "Sunday",
  segunda: "Monday",
  terca: "Tuesday",
  quarta: "Wednesday",
  quinta: "Thursday",
  sexta: "Friday",
  sabado: "Saturday",
};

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

  const tipoLabel = igreja.paroquia
    ? "Paróquia"
    : igreja.capela
    ? "Capela"
    : "Igreja";

  const imagemUrl = resolverUrlImagem(igreja.imagem_url);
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

  // OpeningHoursSpecification para o JSON-LD
  const openingHoursSpecification = celebracoes
    .filter((c) => c.dia && DIAS_SCHEMA[c.dia] && c.horario_inicio && c.horario_fim)
    .map((c) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DIAS_SCHEMA[c.dia],
      opens: c.horario_inicio,
      closes: c.horario_fim,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PlaceOfWorship",
    name: igreja.nome,
    description: `Horários de missas e celebrações na ${igreja.nome} - Bairro ${igreja.bairro}, ${igreja.cidade}-PI.`,
    url: `${MEDIA_BASE_URL}/igrejas/${igreja.slug}/`,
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
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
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

      {/* HERO DA IGREJA */}
      <section className="church-hero" style={heroStyle}>
        <div className="container">
          <div className="church-hero-content">
            <span className="church-category">{tipoLabel}</span>

            <h1 className="church-name">{igreja.nome}</h1>

            <div className="church-location-brief">
              <p>
                📍 {igreja.endereco}
                {igreja.bairro ? ` - ${igreja.bairro}` : ""}
                {igreja.cidade ? ` | ${igreja.cidade}` : ""}
              </p>
            </div>

            {igreja.maps && (
              <div className="church-hero-actions">
                <a
                  href={igreja.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  Ver no Google Maps
                </a>
              </div>
            )}

            <CompartilharIgreja nomeIgreja={igreja.nome} />
          </div>
        </div>
      </section>

      {/* DETALHES DA IGREJA */}
      <section className="church-details section-padding">
        <div className="container">
          <div className="church-main-grid">
            {/* COLUNA ESQUERDA: INFORMAÇÕES E REDES */}
            <div className="church-info-column">
              <div className="info-card">
                <h3>Sobre a {tipoLabel}</h3>

                {Array.isArray(igreja.clerigos) && igreja.clerigos.length > 0 && (
                  <div className="info-item">
                    <span className="info-icon">
                      <i className="fa-solid fa-person-praying"></i>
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
                              Ver <i className="fa-solid fa-chevron-right"></i>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {igreja.telefone && (
                  <div className="info-item">
                    <span className="info-icon">📞</span>
                    <div>
                      <strong>Telefone(s)</strong>
                      <p>{igreja.telefone}</p>
                    </div>
                  </div>
                )}

                <div className="info-item">
                  <span className="info-icon">
                    <i className="fa-solid fa-church"></i>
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
                    <span className="info-icon">✉️</span>
                    <div>
                      <strong>E-mail</strong>
                      <p>
                        <a href={`mailto:${igreja.email}`}>{igreja.email}</a>
                      </p>
                    </div>
                  </div>
                )}

                <div className="info-item">
                  <span className="info-icon">🚪</span>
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
                        aria-label="Instagram"
                      >
                        <i className="fa-brands fa-instagram fa-2x"></i>
                      </a>
                    )}

                    {igreja.facebook && (
                      <a
                        href={igreja.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn facebook_meta"
                        aria-label="Facebook"
                      >
                        <i className="fa-brands fa-facebook fa-2x"></i>
                      </a>
                    )}

                    {igreja.whatsapp_url && (
                      <a
                        href={igreja.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn whatsapp"
                        aria-label="WhatsApp"
                      >
                        <i className="fa-brands fa-whatsapp fa-2x"></i>
                      </a>
                    )}

                    {igreja.youtube && (
                      <a
                        href={igreja.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn youtube"
                        aria-label="YouTube"
                      >
                        <i className="fa-brands fa-youtube fa-2x"></i>
                      </a>
                    )}

                    {igreja.site && (
                      <a
                        href={igreja.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn site"
                        aria-label="Site oficial"
                      >
                        <i className="fa-solid fa-globe fa-2x"></i>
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
                  <span className="icon">🕒</span>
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
                  <p style={{ color: "#64748b", marginBottom: "24px" }}>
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
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title={`Mapa da ${igreja.nome}`}
                    ></iframe>

                    {igreja.maps && (
                      <a
                        href={igreja.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold full-width"
                      >
                        Como chegar
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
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