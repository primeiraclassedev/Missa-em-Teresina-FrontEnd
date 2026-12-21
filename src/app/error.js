"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function GlobalError({ error, retry }) {
  useEffect(() => {
    console.error("Erro não tratado na aplicação:", error);
  }, [error]);

  return (
    <div className="status-page">
      <div className="status-page__card" role="alert">
        <div className="ui-empty__icon" aria-hidden="true">
          <Icon name="alertTriangle" size={30} />
        </div>
        <h1 className="status-page__title">Algo deu errado</h1>
        <p className="status-page__text">
          Não foi possível carregar esta página agora. Tente novamente em
          instantes ou volte para o início.
        </p>
        <div className="status-page__actions">
          <Button onClick={() => retry()}>Tentar novamente</Button>
          <Button href="/" variant="secondary">
            Ir para o início
          </Button>
        </div>
      </div>
    </div>
  );
}
