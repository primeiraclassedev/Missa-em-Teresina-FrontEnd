import { getQuantidades } from "@/services/api";
import Icon from "./ui/Icon";

export default async function AboutSection() {
  const dados = await getQuantidades();

  const totalIgrejas = dados?.igrejas ?? 0;
  const totalCelebracoes = dados?.celebracoes ?? 0;

  return (
    <section id="sobre" className="about section-padding">
      <div className="container about-wrapper">
        <div className="about-content">
          <span className="subtitle">Propósito &amp; Devoção</span>
          <h2>
            Nossa <em>Missão</em>
          </h2>
          <p>
            O <strong>Missa em Teresina</strong> nasceu do desejo de facilitar o
            encontro entre o fiel e a Eucaristia. Em um mundo cada vez mais
            digital, usamos a tecnologia como ponte para o sagrado.
          </p>
          <p>
            Nossa plataforma centraliza informações de igrejas e celebrações,
            ajudando você a encontrar horários, endereços e comunidades com mais
            praticidade.
          </p>
          <div className="about-quote">
            <p>
              &ldquo;Onde dois ou três estiverem reunidos em meu nome, eu estou
              ali, no meio deles.&rdquo;
            </p>
          </div>
        </div>

        <div className="about-visual-grid">
          <div className="stat-card">
            <div className="stat-icon" aria-hidden="true">
              <Icon name="church" size={28} />
            </div>
            <span className="stat-number">{totalIgrejas}</span>
            <span className="stat-label">Igrejas Cadastradas</span>
          </div>

          <div className="stat-card featured">
            <div className="stat-icon" aria-hidden="true">
              <Icon name="heart" size={28} />
            </div>
            <span className="stat-number">100%</span>
            <span className="stat-label">Gratuito e Voluntário</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon" aria-hidden="true">
              <Icon name="clock" size={28} />
            </div>
            <span className="stat-number">{totalCelebracoes}</span>
            <span className="stat-label">Celebrações Cadastradas</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon" aria-hidden="true">
              <Icon name="mapPin" size={28} />
            </div>
            <span className="stat-label">
              Informações organizadas por localização
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
