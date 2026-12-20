"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SacerdotesBusca({ buscaInicial = "" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [termo, setTermo] = useState(buscaInicial);

  useEffect(() => {
    setTermo(buscaInicial);
  }, [buscaInicial]);

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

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

        <form onSubmit={handleSubmit} className="search-form">
          <div className="search-input-wrapper">
            <svg
              className="search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>

            <input
              type="text"
              name="q"
              value={termo}
              onChange={(e) => setTermo(e.target.value)}
              placeholder="Buscar sacerdote por nome..."
              aria-label="Buscar sacerdote"
            />

            <button type="submit" className="btn btn-gold">
              Buscar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}