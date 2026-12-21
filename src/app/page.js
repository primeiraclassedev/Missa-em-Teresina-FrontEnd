import { Suspense } from "react";
import Hero from "@/components/Hero";
import QuickLinks from "@/components/QuickLinks";
import ProximasMissas from "@/components/ProximasMissas";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import { getProximasMissas } from "@/services/api";
import { mapearCelebracaoParaCard } from "@/utils/formatarMissa";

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
