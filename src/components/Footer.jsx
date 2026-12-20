import Link from "next/link";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3 style={{ color: "white", marginBottom: "15px" }}>
            Missa em Teresina
          </h3>
          <p>
            Conectamos o católico teresinense à igreja mais próxima facilitando
            o encontro com Jesus Eucarístico.
          </p>
        </div>

        <div className="footer-links">
          <h4 style={{ color: "white" }}>Links Rápidos</h4>
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/celebracoes/?categoria=missa">Missas de hoje em Teresina</Link></li>
            <li><Link href="/celebracoes/?lat=&lng=&dia=domingo&horario_inicio=&bairro=&categoria=missa">Missas de domingo</Link></li>
            <li><Link href="/celebracoes/?categoria=confissao">Horários de confissão</Link></li>
            <li><Link href="/igrejas/">Igrejas em Teresina</Link></li>
            <li><Link href="/celebracoes/">Celebrações</Link></li>
            <li><Link href="/noticias/">Notícias</Link></li>
            <li><Link href="/liturgia/">Liturgia Diária</Link></li>
            <li><Link href="/santo-do-dia/">Santo do Dia</Link></li>
            <li><Link href="/oracoes/">Orações</Link></li>
            <li><Link href="/exame-de-consciencia/">Exame de Consciência</Link></li>
            <li><Link href="/sacerdotes/">Sacerdotes</Link></li>
            <li><Link href="/quem-somos/">Quem Somos</Link></li>
            <li><Link href="/contato/">Contato</Link></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4 style={{ color: "white" }}>Acompanhe</h4>
          <p>Siga-nos para atualizações.</p>

          <div className="footer-social-buttons">
            <a
              href="https://www.instagram.com/missaemteresina/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn instagran"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            <a
              href="https://www.facebook.com/missaemteresina"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn facebook"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.23.2 2.23.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.9h-2.33V22c4.78-.75 8.43-4.91 8.43-9.93z" />
              </svg>
            </a>

            <a
              href="https://twitter.com/missaemteresina"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn twitter"
              aria-label="Twitter"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">
                <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; <CurrentYear /> Missa em Teresina. Todos os direitos reservados.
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
    </footer>
  );
}