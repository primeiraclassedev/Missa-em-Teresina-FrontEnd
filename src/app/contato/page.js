import ContatoForm from "@/components/contato/ContatoForm";
import "./contato.css";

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
    canonical: "https://missaemteresina.com.br/contato/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Contato - Missa em Teresina",
    description:
      "Entre em contato conosco para dúvidas, sugestões ou informações sobre as celebrações católicas em Teresina.",
    url: "https://missaemteresina.com.br/contato/",
    locale: "pt_BR",
    images: [
      {
        url: "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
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
    images: [
      "https://missaemteresina.com.br/static/img/logo/logo_1200x630.png",
    ],
  },
};

export default function ContatoPage() {
  return (
    <div className="contact-page">
      {/* SEÇÃO HERO */}
      <section className="contact-hero">
        <div className="container">
          <h1>Fale Conosco</h1>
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
                <h3>Canais de Apoio</h3>
                <div className="c-item">
                  <span className="c-icon">📧</span>
                  <div>
                    <strong>E-mail</strong>
                    <p>contato@missaemteresina.com.br</p>
                  </div>
                </div>
                <div className="c-item">
                  <span className="c-icon">📱</span>
                  <div>
                    <strong>Redes Sociais</strong>
                    <p>@missaemteresina</p>
                  </div>
                </div>
              </div>
              <div className="info-alert">
                <p>
                  <strong>Aviso:</strong> Para atualizações de horários, favor
                  informar o nome da paróquia e o bairro.
                </p>
              </div>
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