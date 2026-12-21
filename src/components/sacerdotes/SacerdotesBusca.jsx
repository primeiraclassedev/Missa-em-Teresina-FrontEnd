"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function SacerdotesBusca({ buscaInicial = "" }) {
  const router = useRouter();
  const [termo, setTermo] = useState(buscaInicial);

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams(window.location.search);

    if (termo.trim() !== "") {
      params.set("q", termo.trim());
    } else {
      params.delete("q");
    }

    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `/sacerdotes?${qs}` : "/sacerdotes");
  }

  return (
    <section className="search-section">
      <div className="container">
        <div className="search-header">
          <h1>Sacerdotes de Teresina</h1>
          <p>
            Encontre a lista completa de sacerdotes que atuam no território da
            Arquidiocese e em quais comunidades eles atuam.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="search-form" role="search">
          <div className="search-input-wrapper">
            <Icon name="search" size={20} className="search-icon" />

            <input
              type="text"
              name="q"
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="Buscar sacerdote por nome..."
              aria-label="Buscar sacerdote por nome"
            />

            <Button type="submit">Buscar</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
