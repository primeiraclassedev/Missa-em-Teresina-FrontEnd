import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="status-page">
      <div className="status-page__card">
        <div className="ui-empty__icon" aria-hidden="true">
          <Icon name="mapPin" size={30} />
        </div>
        <p className="status-page__code" aria-hidden="true">
          404
        </p>
        <h1 className="status-page__title">Página não encontrada</h1>
        <p className="status-page__text">
          O endereço que você tentou acessar não existe ou foi movido. Você pode
          voltar ao início ou consultar as igrejas e celebrações de Teresina.
        </p>
        <div className="status-page__actions">
          <Button href="/">Voltar ao início</Button>
          <Button href="/igrejas/" variant="secondary">
            Ver igrejas
          </Button>
        </div>
      </div>
    </div>
  );
}
