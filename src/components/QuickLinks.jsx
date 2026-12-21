import Link from "next/link";
import Icon from "./ui/Icon";

const RESOURCES = [
  {
    href: "/exame-de-consciencia/",
    title: "Exame de Consciência",
    description: "Prepare-se para o Sacramento da Confissão com um guia prático.",
    cta: "Exame de consciência para confissão",
    icon: "heart",
  },
  {
    href: "/liturgia/",
    title: "Liturgia do Dia",
    description: "Acompanhe as leituras, salmos e o Evangelho de hoje.",
    cta: "Liturgia de hoje",
    icon: "book",
  },
  {
    href: "/santo-do-dia/",
    title: "Santo do Dia",
    description: "Conheça a história e o exemplo de vida do santo celebrado hoje.",
    cta: "Santo celebrado hoje",
    icon: "shield",
  },
  {
    href: "/oracoes/",
    title: "Orações",
    description: "Um devocionário com as principais preces da tradição católica.",
    cta: "Orações católicas",
    icon: "praying",
  },
];

export default function QuickLinks() {
  return (
    <section className="quick-links section-padding">
      <div className="container quick-links__grid">
        <header className="quick-links__intro">
          <span className="section-eyebrow">Fé e vida sacramental</span>
          <h2>
            Recursos <em>Espirituais</em>
          </h2>
          <p>
            Encontre ferramentas essenciais para fortalecer sua caminhada de fé
            e vida sacramental.
          </p>
        </header>

        <ol className="quick-links__list">
          {RESOURCES.map((item, index) => (
            <li key={item.href}>
              <Link href={item.href} className="quick-link">
                <span className="quick-link__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="quick-link__icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </span>

                <span className="quick-link__body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </span>

                <span className="quick-link__cta">
                  {item.cta}
                  <Icon name="arrowRight" size={15} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
