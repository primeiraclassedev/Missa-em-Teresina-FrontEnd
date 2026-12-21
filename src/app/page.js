import { Suspense } from "react";
import Hero from "@/components/Hero";
import QuickLinks from "@/components/QuickLinks";
import ProximasMissas from "@/components/ProximasMissas";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { getProximasMissas } from "@/services/api";
import { mapearCelebracaoParaCard } from "@/utils/formatarMissa";

async function ProximasMissasConteudo() {
  const resultados = await getProximasMissas();
  const missas = resultados.map(mapearCelebracaoParaCard);

  return <ProximasMissas missas={missas} />;
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickLinks />
      <Suspense fallback={<ProximasMissas missas={[]} />}>
        <ProximasMissasConteudo />
      </Suspense>

      <Suspense fallback={null}>
        <AboutSection />
      </Suspense>
      <ContactSection />
    </>
  );
}