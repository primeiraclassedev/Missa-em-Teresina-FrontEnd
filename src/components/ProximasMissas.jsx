// components/ProximasMissas.jsx
import MissaCard from "./MissaCard";

export default function ProximasMissas({ missas = [] }) {
  return (
    <section id="proximas-missas" className="missas-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="subtitle">Celebrações de hoje e amanhã</span>
          <h2>Próximas Missas</h2>
          <p>
            Não perca o momento da comunhão. Encontre as celebrações mais
            próximas.
          </p>
        </div>

        <div className="missas-grid">
          {missas.map((missa) => (
            <MissaCard key={missa.slug} missa={missa} />
          ))}
        </div>
      </div>
    </section>
  );
}