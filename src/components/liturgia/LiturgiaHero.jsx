import Link from "next/link";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import ShareButtons from "@/components/ui/ShareButtons";

export default function LiturgiaHero({
  dataTexto,
  dataIso,
  titulo,
  cor,
  alerta = null,
}) {
  const corClasse = cor ? cor.toLowerCase() : "verde";

  return (
    <section className="lp-hero">
      <div className="lp-container">
        <div className="lp-hero-content">
          {dataTexto && <span className="lp-tagline">{dataTexto}</span>}
          <h1 className="lp-hero-title">{titulo}</h1>

          {cor && (
            <div className="lp-cor-wrapper">
              <span className={`lp-cor-badge lp-cor--${corClasse}`}>
                Cor: {cor}
              </span>
            </div>
          )}

          {alerta && <Alert variant="warning">{alerta}</Alert>}

          <form method="get" action="/liturgia" className="lp-date-form">
            <label htmlFor="lp-data-liturgia">
              Escolha uma data para consultar a liturgia
            </label>

            <div className="lp-date-form-row">
              <input
                type="date"
                id="lp-data-liturgia"
                name="data"
                defaultValue={dataIso || ""}
              />

              <button type="submit">Ver liturgia</button>

              <Link href="/liturgia" className="lp-date-reset">
                Hoje
              </Link>
            </div>
          </form>
        </div>
      </div>

      <ShareButtons
        text="Confira a liturgia do dia"
        twitterText="Confira a liturgia do dia."
      />
    </section>
  );
}
