import ContatoForm from "@/components/contato/ContatoForm";
import Alert from "@/components/ui/Alert";
import Icon from "@/components/ui/Icon";
import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import "./contato.css";

const URL_PAGINA = siteUrl("/contato/");

export const metadata = {
  title: "Contato - Missa em Teresina",
  description:
    "Entre em contato conosco para dúvidas, sugestões ou informações sobre as celebrações católicas em Teresina.",
  keywords: [
    "missa em teresina",
    "horários de missa",
    "igrejas em teresina",
    "celebração católica",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Contato - Missa em Teresina",
    description:
      "Entre em contato conosco para dúvidas, sugestões ou informações sobre as celebrações católicas em Teresina.",
    url: URL_PAGINA,
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG_PADRAO,
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Contato - Missa em Teresina",
    description:
      "Entre em contato conosco para dúvidas, sugestões ou informações sobre as celebrações católicas em Teresina.",
    images: [IMAGEM_OG_PADRAO],
  },
};

export default function ContatoPage() {
  return (
    <div className="contact-page">
      {/* SEÇÃO HERO */}
      <section className="contact-hero">
        <div className="container">
          <h1>Fale conosco</h1>
          <p>
            Dúvidas, sugestões ou atualizações de horários? Estamos prontos para
            ouvir você.
          </p>
        </div>
      </section>

      {/* SEÇÃO FORMULÁRIO */}
      <section className="contact-form-section section-padding">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info-aside">
              <div className="info-card-small">
                <h3>Canais de apoio</h3>
                <div className="c-item">
                  <span className="c-icon" aria-hidden="true">
                    <Icon name="mail" size={20} />
                  </span>
                  <div>
                    <strong>E-mail</strong>
                    <p>contato@missaemteresina.com.br</p>
                  </div>
                </div>
                <div className="c-item">
                  <span className="c-icon" aria-hidden="true">
                    <Icon name="instagram" size={20} />
                  </span>
                  <div>
                    <strong>Redes sociais</strong>
                    <p>@missaemteresina</p>
                  </div>
                </div>
              </div>
              <Alert variant="info">
                <p>
                  <strong>Aviso:</strong> para atualizações de horários, informe
                  o nome da paróquia e o bairro.
                </p>
              </Alert>
            </div>

            <div className="form-container">
              <ContatoForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
