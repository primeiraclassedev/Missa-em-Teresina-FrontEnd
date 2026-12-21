import ShareButtons from "@/components/ui/ShareButtons";
import ExameInterativo from "@/components/exame/ExameInterativo";
import { siteUrl, mediaUrl } from "@/config/site";
import "./exame.css";

const URL_PAGINA = siteUrl("/exame-de-consciencia/");
const IMAGEM_OG = mediaUrl("/img/logo/exame1200x630.png");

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
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Exame de Consciência - Missa em Teresina",
    description:
      "Faça seu exame de consciência para se preparar para a confissão. Encontre igrejas, horários e celebrações católicas em Teresina.",
    url: URL_PAGINA,
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG,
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
    images: [IMAGEM_OG],
  },
};

export default function ExameDeConscienciaPage() {
  return (
    <div className="qs-page qs-page--exame">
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

        <ShareButtons
          text="Prepare-se para confissão fazendo seu exame de consciência"
          twitterText="Prepare-se para confissão fazendo seu exame de consciência."
        />
      </section>

      <ExameInterativo />
    </div>
  );
}
