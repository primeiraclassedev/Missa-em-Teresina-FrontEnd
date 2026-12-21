import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ShareButtons from "@/components/ui/ShareButtons";
import formatarData from "@/utils/formatarData";

export default function SantoDoDia({ santo }) {
  return (
    <div className="liturgia-page liturgia-page--santo">
      {/* SECTION HERO */}
      <section className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-content">
            <span className="lp-tagline">{formatarData(santo.data)}</span>
            <h1 className="lp-hero-title">{santo.nome}</h1>

            <ShareButtons
              text="Conheça o Santo do Dia"
              twitterText="Conheça o Santo do Dia."
            />

            <form method="get" action="/santo-do-dia" className="lp-date-form">
              <label htmlFor="lp-data-santo">
                Escolha uma data para consultar o santo do dia
              </label>
              <div className="lp-date-form-row">
                <input
                  type="date"
                  id="lp-data-santo"
                  name="data"
                  defaultValue={santo.data || ""}
                />
                <button type="submit">Consultar</button>
                <Link href="/santo-do-dia" className="lp-date-reset">
                  Hoje
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="lp-container lp-main-grid">
        <article className="lp-content-column">
          {santo.imagem_url && (
            <figure className="santo-featured-figure">
              <img
                src={santo.imagem_url}
                alt={santo.imagem_alt || santo.nome}
                className="santo-image"
              />
              <figcaption className="santo-img-caption">
                Ilustração: {santo.imagem_alt || santo.nome}
              </figcaption>
            </figure>
          )}

          <section className="lp-reading-section lp-salmo">
            <div
              className="lp-reading-text lp-reading-text--italic"
              dangerouslySetInnerHTML={{ __html: santo.conteudo_html || "" }}
            />
          </section>

          {santo.fonte_url && (
            <div className="lp-source">
              <Button
                href={santo.fonte_url}
                external
                variant="secondary"
                size="sm"
                iconRight={<Icon name="externalLink" size={16} />}
              >
                Ver fonte original
              </Button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
