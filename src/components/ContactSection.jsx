import ContatoForm from "./contato/ContatoForm";
import Icon from "./ui/Icon";

export default function ContactSection() {
  return (
    <section id="contato" className="hc-section section-padding">
      <div className="container">
        <div className="hc-wrapper">
          <div className="hc-info-column">
            <div className="hc-header">
              <span className="hc-subtitle">Canais de apoio</span>
              <h2 className="hc-title">
                Fale <em>conosco</em>
              </h2>
              <p className="hc-description">
                Dúvidas, sugestões ou atualizações de horários? Estamos prontos
                para ouvir você.
              </p>
            </div>

            <div className="hc-info-list">
              <div className="hc-info-item">
                <span className="hc-icon" aria-hidden="true">
                  <Icon name="mail" size={20} />
                </span>
                <div className="hc-info-text">
                  <strong>E-mail</strong>
                  <p>contato@missaemteresina.com.br</p>
                </div>
              </div>

              <div className="hc-info-item">
                <span className="hc-icon" aria-hidden="true">
                  <Icon name="instagram" size={20} />
                </span>
                <div className="hc-info-text">
                  <strong>Redes sociais</strong>
                  <p>@missaemteresina</p>
                </div>
              </div>
            </div>

            <div className="hc-alert-box">
              <p>
                <strong>Aviso:</strong> para atualizações de horários, informe o
                nome da paróquia e o bairro.
              </p>
            </div>
          </div>

          <div className="hc-form-card">
            <ContatoForm idPrefix="hc" />
          </div>
        </div>
      </div>
    </section>
  );
}
