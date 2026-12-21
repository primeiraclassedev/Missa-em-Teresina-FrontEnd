"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function IgrejasBusca({ searchInicial = "", temLocalizacao }) {
  const router = useRouter();
  const [termo, setTermo] = useState(searchInicial);
  const [statusTexto, setStatusTexto] = useState(
    temLocalizacao
      ? "Ordenado por proximidade da sua localização"
      : "Buscando sua localização para ordenar por proximidade..."
  );
  const tentouGeoRef = useRef(false);

  useEffect(() => {
    if (temLocalizacao || tentouGeoRef.current) return;
    tentouGeoRef.current = true;

    if (!navigator.geolocation) {
      const timer = setTimeout(() => {
        setStatusTexto(
          "Seu navegador não permite capturar localização. As igrejas serão exibidas em ordem alfabética."
        );
      }, 0);
      return () => clearTimeout(timer);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const params = new URLSearchParams(window.location.search);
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
  }, [temLocalizacao, router]);

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams(window.location.search);

    if (termo.trim() !== "") {
      params.set("search", termo.trim());
    } else {
      params.delete("search");
    }

    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `/igrejas?${qs}` : "/igrejas");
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

          <form onSubmit={handleSubmit} className="search-form" role="search">
            <div className="search-input-wrapper">
              <Icon name="search" size={20} className="search-icon" />

              <input
                type="text"
                name="search"
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                placeholder="Buscar igreja por nome ou bairro..."
                aria-label="Buscar igreja por nome ou bairro"
              />

              <Button type="submit">Buscar</Button>
            </div>
          </form>
        </div>
      </section>

      <section className="sorting-status-section">
        <div className="container">
          <div className={`status-badge ${temLocalizacao ? "geo-active" : ""}`}>
            <Icon name="mapPin" size={16} className="status-icon" />
            <span className="status-text" id="location-status" role="status">
              {statusTexto}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
