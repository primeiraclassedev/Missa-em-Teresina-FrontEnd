import { siteUrl, IMAGEM_OG_PADRAO } from "@/config/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./quem_somos.css";

const URL_PAGINA = siteUrl("/quem-somos/");

export const metadata = {
  title: "Quem somos: o guia de horários de missa de Teresina | Missa em Teresina",
  description:
    "O Missa em Teresina reúne horários de missas, confissões e celebrações de mais de 240 igrejas da capital piauiense, para você encontrar a celebração mais perto.",
  keywords: [
    "missa em teresina",
    "igrejas em teresina",
    "paróquias em teresina",
    "Oliver César Vieira Mesquita",
    "Isaque Abraão de Sousa Santos",
    "Johny William Pereira de Sousa",
  ],
  alternates: {
    canonical: URL_PAGINA,
  },
  openGraph: {
    type: "website",
    siteName: "Missa em Teresina",
    title: "Quem somos: o guia de horários de missa de Teresina | Missa em Teresina",
    description:
      "O Missa em Teresina reúne horários de missas, confissões e celebrações de mais de 240 igrejas da capital piauiense, para você encontrar a celebração mais perto.",
    url: URL_PAGINA,
    locale: "pt_BR",
    images: [
      {
        url: IMAGEM_OG_PADRAO,
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@missaemteresina",
    title: "Quem somos: o guia de horários de missa de Teresina | Missa em Teresina",
    description:
      "O Missa em Teresina reúne horários de missas, confissões e celebrações de mais de 240 igrejas da capital piauiense, para você encontrar a celebração mais perto.",
    images: [IMAGEM_OG_PADRAO],
  },
};

export default function QuemSomosPage() {
  return (
    <div className="qs-page qs-page--quem-somos">
      {/* SEÇÃO HERO */}
      <section className="qs-hero">
        <div className="qs-container">
          <div className="qs-hero__content">
            <h1 className="qs-hero__title">Sobre o Missa em Teresina</h1>
            <p className="qs-hero__subtitle">
              Nossa missão é facilitar o encontro entre o fiel e a Sagrada
              Eucaristia através da informação acessível.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO PROPÓSITO */}
      <section className="qs-section qs-padding">
        <div className="qs-container">
          <div className="qs-grid-split">
            <div className="qs-content-block">
              <span className="qs-label">Nossa Essência</span>
              <h2 className="qs-title">Da fé popular do povo teresinense</h2>
              <p className="qs-text">
                Teresina traz em seu solo a quentura do sol e no peito do seu
                povo uma devoção inabalável. Entre os rios que cortam a cidade,
                sobra um vento de prece que faz da nossa capital o coração mais
                católico do país. Segundo os dados do Censo 2022 do IBGE,
                70,18% da população de dez anos ou mais de idade professa a
                religião católica apostólica romana — a maior proporção entre
                todas as capitais do Brasil, testemunho vivo de uma fé que
                atravessa gerações.
              </p>

              <div className="qs-quote">
                <p className="qs-quote__text">
                  &ldquo;Do nascer ao pôr do sol, um sacrifício perfeito.&rdquo;
                </p>
              </div>

              <p className="qs-text">
                A dimensão dessa presença pode ser percebida na própria
                estrutura da Igreja em Teresina.
              </p>
              <p className="qs-text">
                A Arquidiocese de Teresina está presente por meio de 78
                paróquias, 11 áreas pastorais, 12 diaconias territoriais, 2
                diaconias setoriais, 3 capelanias e 6 capelas. Ao redor delas,
                uma imensa rede de 1.277 comunidades mantém viva a presença da
                Igreja nos mais diversos lugares da cidade e de seu território
                pastoral. Essa presença é organizada em 13 foranias, além de
                contar com uma paróquia militar e uma capelania militar.
              </p>
              <p className="qs-text">
                São muitos lugares. Muitos altares. Muitos caminhos. Mas uma só
                Igreja.
              </p>
              <p className="qs-text">
                São mais de 200 clérigos, entre diáconos, presbíteros e bispos,
                que servem ao povo de Deus nas comunidades, paróquias,
                capelanias e demais espaços de missão.
              </p>
              <p className="qs-text">
                Também fazem parte dessa riqueza 48 institutos de vida
                consagrada e associações de fiéis. São 17 institutos de vida
                consagrada femininos, 8 masculinos, 4 institutos seculares, 8
                novas comunidades com estatuto canônico e outras 9 novas
                comunidades em formação, ainda sem estatuto canônico.
              </p>
              <p className="qs-text">
                Cada vocação possui seu próprio caminho. Cada comunidade, seu
                próprio rosto. Cada missão, sua própria história. E todas elas
                ajudam a formar o grande mosaico da fé católica em Teresina.
              </p>
            </div>

            <div className="qs-visual-block">
              <div className="qs-symbol-card">
                <div className="qs-symbol-card__icon" aria-hidden="true">
                  <Icon name="sparkles" size={26} />
                </div>
                <p className="qs-symbol-card__text">
                  Nascemos para conectar o coração do fiel ao altar mais
                  próximo, utilizando a tecnologia para transformar a busca pela
                  Eucaristia em um encontro simples com a fé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO QUEM SOMOS (INSTITUCIONAL) */}
      <section className="qs-section qs-section--alt qs-padding">
        <div className="qs-container">
          <div className="qs-grid-split qs-grid-split--reverse">
            <div className="qs-image-block">
              <div className="qs-placeholder-img">
                <img
                  src="/img/sao_carlos_acutis.png"
                  alt="São Carlo Acutis - Inspiração do Missa em Teresina"
                  className="img_carlo_acutis"
                />
              </div>
            </div>
            <div className="qs-content-block">
              <h2 className="qs-title">Uma iniciativa Independente</h2>
              <p className="qs-text">
                Em meio a uma Igreja tão viva, surgiu uma pergunta simples: Como
                encontrar uma Missa? Onde celebrar hoje? Qual igreja fica mais
                próxima? Que horas começa a celebração? Onde estão as
                comunidades, capelas e paróquias de Teresina? Foi dessa
                necessidade cotidiana que nasceu o{" "}
                <strong>Missa em Teresina</strong>.
              </p>
              <p className="qs-text">
                O projeto foi idealizado e desenvolvido por Oliver César Vieira
                Mesquita, Isaque Abraão de Sousa Santos e Johny William Pereira
                de Sousa. Inspirados por São Carlo Acutis, o objetivo do site é
                de facilitar o acesso dos fiéis ao sacramento da Eucaristia e à
                comunhão com a Igreja, ajudando cada teresinense a encontrar o
                altar mais próximo.
              </p>
              <p className="qs-text">
                Não somos um órgão oficial da Arquidiocese de Teresina.
                Trabalhamos de forma independente, com respeito à Igreja e às
                suas comunidades, buscando sempre a maior fidelidade possível às
                informações fornecidas pelas secretarias paroquiais e
                responsáveis por cada local.
              </p>
              <p className="qs-text">
                Porque sabemos que um horário correto pode parecer apenas uma
                pequena informação. Mas, para alguém que procura uma Missa, ele
                pode significar muito. Pode ser o encontro que estava sendo
                procurado. Pode ser a oração de uma família. Pode ser o início
                de um retorno. Pode ser simplesmente o momento em que alguém
                entra em uma igreja, se coloca diante do altar e encontra Deus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DIFERENCIAIS */}
      <section className="qs-section qs-padding">
        <div className="qs-container">
          <div className="qs-header-center">
            <h2 className="qs-title">Por que usar o portal?</h2>
          </div>
          <div className="qs-features-grid">
            <div className="qs-feature-card">
              <div className="qs-feature-card__icon" aria-hidden="true">
                <Icon name="mapPin" size={24} />
              </div>
              <h3 className="qs-feature-card__title">Proximidade</h3>
              <p className="qs-feature-card__text">
                Utilizamos geolocalização para mostrar as igrejas que estão ao
                seu redor agora.
              </p>
            </div>
            <div className="qs-feature-card">
              <div className="qs-feature-card__icon" aria-hidden="true">
                <Icon name="clock" size={24} />
              </div>
              <h3 className="qs-feature-card__title">Atualização</h3>
              <p className="qs-feature-card__text">
                Busca constante pela veracidade dos horários de missas e
                confissões.
              </p>
            </div>
            <div className="qs-feature-card">
              <div className="qs-feature-card__icon" aria-hidden="true">
                <Icon name="heart" size={24} />
              </div>
              <h3 className="qs-feature-card__title">100% Gratuito</h3>
              <p className="qs-feature-card__text">
                Acesso livre para todos os fiéis, sem anúncios intrusivos ou
                taxas.
              </p>
            </div>
            <div className="qs-feature-card">
              <div className="qs-feature-card__icon" aria-hidden="true">
                <Icon name="checkCircle" size={24} />
              </div>
              <h3 className="qs-feature-card__title">Fácil de usar</h3>
              <p className="qs-feature-card__text">
                Interface intuitiva pensada para todas as idades e dispositivos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO CTA */}
      <section className="qs-cta-section">
        <div className="qs-container">
          <div className="qs-cta-box">
            <h2 className="qs-cta-box__title">
              Pronto para celebrar sua fé?
            </h2>
            <Button href="/celebracoes/" size="lg">
              Encontrar Missas agora
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
