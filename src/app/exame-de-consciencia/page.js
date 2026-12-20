import ShareButtons from "@/components/exame/ShareButtons";
import ExameInterativo from "@/components/exame/ExameInterativo";
import "./exame.css";
import "./share-buttons.css";

export const metadata = {
  title: "Exame de Consciência - Missa em Teresina",
  description:
    "Faça seu exame de consciência para se preparar para a confissão. Encontre igrejas, horários e celebrações católicas em Teresina.",
  keywords: [
    "exame de consciência",
    "confissão",
    "igrejas em teresina",
    "celebração católica",
    "paróquias em teresina",
  ],
  alternates: {
    canonical: "https://missaemteresina.com.br/exame-de-consciencia/",
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Exame de Consciência - Missa em Teresina",
    description:
      "Faça seu exame de consciência para se preparar para a confissão. Encontre igrejas, horários e celebrações católicas em Teresina.",
    url: "https://missaemteresina.com.br/exame-de-consciencia/",
    locale: "pt_BR",
    images: [
      {
        url: "https://missaemteresina.com.br/static/img/logo/exame1200x630.png",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Exame de Consciência - Missa em Teresina",
    description:
      "Faça seu exame de consciência para se preparar para a confissão. Encontre igrejas, horários e celebrações católicas em Teresina.",
    images: [
      "https://missaemteresina.com.br/static/img/logo/exame1200x630.png",
    ],
  },
};

export default function ExameDeConscienciaPage() {
  return (
    <div className="qs-page" style={{ marginBottom: "30px" }}>
      <section className="qs-hero">
        <div className="qs-container">
          <div className="qs-hero__content">
            <span className="qs-tagline">Preparando para confissão</span>
            <h1 className="qs-hero__title">Exame de Consciência</h1>
            <p className="qs-hero__subtitle">
              Antes de se confessar com o sacerdote faça uma experiência de
              autoconhecimento e reconheça suas falhas. Seus dados não são
              enviados ao servidor. Tudo o que você marcar será apagado ao
              fechar ou limpar a página.
            </p>
          </div>
        </div>

        <ShareButtons />
      </section>

      <ExameInterativo />
    </div>
  );
}