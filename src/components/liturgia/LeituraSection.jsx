export default function LeituraSection({
  label,
  referencia,
  titulo,
  texto,
  isEvangelho = false,
}) {
  if (!texto) return null;

  if (isEvangelho) {
    return (
      <section className="lp-reading-section lp-evangelho">
        <div className="lp-evangelho-header">
          <h3 className="lp-section-label lp-section-label--gold">{label}</h3>
          <div className="lp-reading-meta">
            <span className="lp-reading-ref">{referencia}</span>
            <h2 className="lp-reading-title">{titulo}</h2>
          </div>
        </div>
        <div className="lp-reading-text lp-reading-text--gospel">
          <p>{texto}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="lp-reading-section">
      <h3 className="lp-section-label">{label}</h3>
      <div className="lp-reading-meta">
        <span className="lp-reading-ref">{referencia}</span>
        <h2 className="lp-reading-title">{titulo}</h2>
      </div>
      <div className="lp-reading-text">
        <p>{texto}</p>
      </div>
    </section>
  );
}