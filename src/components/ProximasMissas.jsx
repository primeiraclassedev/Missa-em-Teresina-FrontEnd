import MissaCard from "./MissaCard";
import EmptyState from "./ui/EmptyState";
import Icon from "./ui/Icon";

export default function ProximasMissas({ missas = [] }) {
  return (
    <section id="proximas-missas" className="missas-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Celebrações de hoje e amanhã</span>
          <h2>
            Próximas <em>Missas</em>
          </h2>
          <p>
            Não perca o momento da comunhão. Encontre as celebrações mais
            próximas.
          </p>
        </div>

        {missas.length > 0 ? (
          <div className="missas-grid">
            {missas.map((missa) => (
              <MissaCard key={missa.slug} missa={missa} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Icon name="calendar" size={28} />}
            title="Nenhuma missa próxima no momento"
            description="Ainda não há celebrações cadastradas para hoje ou amanhã. Consulte os horários de todas as igrejas ou veja as celebrações da semana."
            action="Ver igrejas"
            actionHref="/igrejas/"
            secondaryAction="Ver celebrações"
            secondaryHref="/celebracoes/"
          />
        )}
      </div>
    </section>
  );
}
