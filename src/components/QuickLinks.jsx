import Link from "next/link";

const RESOURCES = [
  {
    href: "/exame-de-consciencia/",
    title: "Exame de Consciência",
    description: "Prepare-se para o Sacramento da Confissão com um guia prático.",
    cta: "Exame de consciência para confissão",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    href: "/liturgia/",
    title: "Liturgia do Dia",
    description: "Acompanhe as leituras, salmos e o Evangelho de hoje.",
    cta: "Liturgia de hoje",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    href: "/santo-do-dia/",
    title: "Santo do Dia",
    description: "Conheça a história e o exemplo de vida do santo celebrado hoje.",
    cta: "Santo celebrado hoje",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    href: "/oracoes/",
    title: "Orações",
    description: "Um devocionário com as principais preces da tradição católica.",
    cta: "Orações católicas",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 13.5 9 11V5.5a1 1 0 0 1 2 0V10" />
        <path d="M9 10V4.5a1 1 0 0 1 2 0V10" />
        <path d="M17.5 13.5 15 11V5.5a1 1 0 0 0-2 0V10" />
        <path d="M15 10V4.5a1 1 0 0 0-2 0V10" />
        <path d="M9 10c0 3 1.5 5 3 6" />
        <path d="M15 10c0 3-1.5 5-3 6" />
        <path d="M3 17c2-2 4-3 6-3" />
        <path d="M21 17c-2-2-4-3-6-3" />
        <path d="M8 18c1.5.8 6.5.8 8 0" />
      </svg>
    ),
  },
];

export default function QuickLinks() {
  return (
    <section className="quick-links section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Recursos Espirituais</h2>
          <p>
            Encontre ferramentas essenciais para fortalecer sua caminhada de fé
            e vida sacramental.
          </p>
        </div>

        <div className="quick-links-grid">
          {RESOURCES.map((item) => (
            <Link key={item.href} href={item.href} className="quick-card">
              <div className="quick-card__icon-box">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="quick-card__btn">
                {item.cta} <i className="fas fa-chevron-right"></i>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}