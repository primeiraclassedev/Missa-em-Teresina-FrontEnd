import { Suspense } from "react";
import Hero from "@/components/Hero";
import QuickLinks from "@/components/QuickLinks";
import ProximasMissas from "@/components/ProximasMissas";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import { getProximasMissas } from "@/services/api";
import { mapearCelebracaoParaCard } from "@/utils/formatarMissa";
import { SITE_URL } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacao`,
      name: "Missa em Teresina",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/img/logo/logo_1200x630.png`,
      email: "contato@missaemteresina.com.br",
      sameAs: ["https://www.instagram.com/missaemteresina/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      name: "Missa em Teresina",
      alternateName: "Horários de missa em Teresina",
      url: `${SITE_URL}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
  ],
};

async function ProximasMissasConteudo() {
  const resultados = await getProximasMissas();
  const missas = resultados.map(mapearCelebracaoParaCard);

  return <ProximasMissas missas={missas} />;
}

function ProximasMissasFallback() {
  return (
    <section className="missas-section section-padding" aria-busy="true">
      <div className="container">
        <SkeletonGrid count={3} label="Carregando próximas missas" />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <QuickLinks />
      <Suspense fallback={<ProximasMissasFallback />}>
        <ProximasMissasConteudo />
      </Suspense>

      <Suspense fallback={null}>
        <AboutSection />
      </Suspense>
      <ContactSection />
    </>
  );
}
