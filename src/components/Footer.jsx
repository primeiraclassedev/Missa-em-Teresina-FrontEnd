import Link from "next/link";
import CurrentYear from "./CurrentYear";
import Icon from "./ui/Icon";

const LINKS_RAPIDOS = [
  { href: "/", label: "Início" },
  { href: "/missa-hoje/", label: "Missas de hoje em Teresina" },
  { href: "/missa-domingo/", label: "Missas de domingo" },
  { href: "/confissao/", label: "Horários de confissão" },
  { href: "/igrejas/", label: "Igrejas em Teresina" },
  { href: "/celebracoes/", label: "Celebrações" },
  { href: "/noticias/", label: "Notícias" },
  { href: "/liturgia/", label: "Liturgia Diária" },
  { href: "/santo-do-dia/", label: "Santo do Dia" },
  { href: "/oracoes/", label: "Orações" },
  { href: "/exame-de-consciencia/", label: "Exame de Consciência" },
  { href: "/sacerdotes/", label: "Sacerdotes" },
  { href: "/quem-somos/", label: "Quem Somos" },
  { href: "/contato/", label: "Contato" },
];

const REDES_SOCIAIS = [
  {
    nome: "Instagram",
    href: "https://www.instagram.com/missaemteresina/",
    icone: "instagram",
    classe: "instagran",
  },
  {
    nome: "Facebook",
    href: "https://www.facebook.com/missaemteresina",
    icone: "facebook",
    classe: "facebook",
  },
  {
    nome: "X (Twitter)",
    href: "https://twitter.com/missaemteresina",
    icone: "twitter",
    classe: "twitter",
  },
];

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-watermark" aria-hidden="true">
        Missa em Teresina
      </div>

      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              href="/"
              className="footer-brand__logo"
              aria-label="Missa em Teresina — página inicial"
            >
              <img
                src="/img/logo/missaemteresina.svg"
                width={543}
                height={210}
                alt="Missa em Teresina"
                className="footer-logo-image"
              />
            </Link>
            <p>
              Conectamos o católico teresinense à igreja mais próxima,
              facilitando o encontro com Jesus Eucarístico.
            </p>
          </div>

          <nav className="footer-links" aria-label="Links rápidos">
            <h4>Links rápidos</h4>
            <ul>
              {LINKS_RAPIDOS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-social">
            <h4>Acompanhe</h4>
            <p>Siga-nos para atualizações.</p>

            <div className="footer-social-buttons">
              {REDES_SOCIAIS.map((rede) => (
                <a
                  key={rede.href}
                  href={rede.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`footer-social-btn ${rede.classe}`}
                  aria-label={`${rede.nome} do Missa em Teresina (abre em nova aba)`}
                >
                  <Icon name={rede.icone} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            &copy; <CurrentYear /> Missa em Teresina. Todos os direitos
            reservados.
          </p>
          <p>
            Desenvolvido por{" "}
            <a
              href="https://primeiraclasse.dev.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              Primeira Classe Desenvolvimento de Sistemas
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
