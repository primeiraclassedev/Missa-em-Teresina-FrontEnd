import LiturgiaHero from "./LiturgiaHero";
import LeituraSection from "./LeituraSection";
import LiturgiaSidebar from "./LiturgiaSidebar";

function converterDataBrParaIso(dataBr) {
  if (!dataBr || !dataBr.includes("/")) return "";
  const [dia, mes, ano] = dataBr.split("/");
  return `${ano}-${mes}-${dia}`;
}

export default function LiturgiaView({ liturgia, dataSelecionada = null, alerta = null }) {
  const leituras = liturgia?.leituras || {};
  const primeiraLeitura = leituras.primeiraLeitura?.[0];
  const segundaLeitura = leituras.segundaLeitura?.[0];
  const salmo = leituras.salmo?.[0];
  const evangelho = leituras.evangelho?.[0];

  const dataIso = dataSelecionada || converterDataBrParaIso(liturgia?.data);

  return (
    <div className="liturgia-page liturgia-page--liturgia">
      <LiturgiaHero
        dataTexto={liturgia?.data}
        dataIso={dataIso}
        titulo={liturgia?.liturgia || "Liturgia Diária"}
        cor={liturgia?.cor}
        alerta={alerta}
      />

      <div className="lp-container lp-main-grid">
        {/* COLUNA DE TEXTOS (LEITURAS) */}
        <article className="lp-content-column">
          {/* ANTÍFONA DE ENTRADA */}
          {liturgia?.antifonas?.entrada && (
            <section className="lp-reading-section lp-antifona">
              <h3 className="lp-section-label">Antífona de Entrada</h3>
              <div className="lp-text-card">
                <p className="lp-reading-body">{liturgia.antifonas.entrada}</p>
              </div>
            </section>
          )}

          {/* PRIMEIRA LEITURA */}
          {primeiraLeitura && (
            <LeituraSection
              label="1ª Leitura"
              referencia={primeiraLeitura.referencia}
              titulo={primeiraLeitura.titulo}
              texto={primeiraLeitura.texto}
            />
          )}

          {/* SALMO RESPONSORIAL */}
          {salmo && (
            <section className="lp-reading-section lp-salmo">
              <h3 className="lp-section-label">Salmo Responsorial</h3>
              <div className="lp-reading-meta">
                <span className="lp-reading-ref">{salmo.referencia}</span>
                <h2 className="lp-reading-refrão">R. {salmo.refrao}</h2>
              </div>
              <div className="lp-reading-text lp-reading-text--italic">
                <p className="pre-line">{salmo.texto}</p>
              </div>
            </section>
          )}

          {/* SEGUNDA LEITURA (OPCIONAL) */}
          {segundaLeitura && (
            <LeituraSection
              label="2ª Leitura"
              referencia={segundaLeitura.referencia}
              titulo={segundaLeitura.titulo}
              texto={segundaLeitura.texto}
            />
          )}

          {/* EVANGELHO */}
          {evangelho && (
            <LeituraSection
              label="Evangelho"
              referencia={evangelho.referencia}
              titulo={evangelho.titulo}
              texto={evangelho.texto}
              isEvangelho
            />
          )}
        </article>

        {/* BARRA LATERAL */}
        <LiturgiaSidebar
          oracoes={liturgia?.oracoes}
          antifonas={liturgia?.antifonas}
        />
      </div>
    </div>
  );
}