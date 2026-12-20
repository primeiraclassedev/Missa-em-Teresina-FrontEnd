"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function IgrejasBusca({ searchInicial = "", temLocalizacao }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [termo, setTermo] = useState(searchInicial);
  const [statusTexto, setStatusTexto] = useState(
    temLocalizacao
      ? "Ordenado por proximidade da sua localização"
      : "Buscando sua localização para ordenar por proximidade..."
  );

  useEffect(() => {
    setTermo(searchInicial);
  }, [searchInicial]);

  useEffect(() => {
    if (temLocalizacao) {
      setStatusTexto("Ordenado por proximidade da sua localização");
      return;
    }

    if (!navigator.geolocation) {
      setStatusTexto(
        "Seu navegador não permite capturar localização. As igrejas serão exibidas em ordem alfabética."
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("lat", String(position.coords.latitude));
        params.set("lon", String(position.coords.longitude));
        params.delete("page");
        router.replace(`/igrejas?${params.toString()}`);
      },
      () => {
        setStatusTexto(
          "Não foi possível acessar sua localização. As igrejas serão exibidas em ordem alfabética."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, [temLocalizacao, router, searchParams]);

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (termo.trim() !== "") {
      params.set("search", termo.trim());
    } else {
      params.delete("search");
    }

    params.delete("page");
    router.push(`/igrejas?${params.toString()}`);
  }

  return (
    <>
      <section className="search-section">
        <div className="container">
          <div className="search-header">
            <h1>Igrejas em Teresina</h1>
            <p>
              Encontre a paróquia ou comunidade mais próxima para celebrar sua
              fé.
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
                name="search"
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                placeholder="Buscar igreja por nome ou bairro..."
                aria-label="Buscar igreja"
              />

              <button type="submit" className="btn btn-gold">
                Buscar
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="sorting-status-section">
        <div className="container">
          <div className={`status-badge ${temLocalizacao ? "geo-active" : ""}`}>
            <span className="status-icon">📍</span>
            <span className="status-text" id="location-status">
              {statusTexto}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}