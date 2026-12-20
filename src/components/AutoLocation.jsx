// components/AutoLocation.jsx
"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function AutoLocation({ enabled = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!enabled) return;

    const params = new URLSearchParams(searchParams.toString());
    const lat = Number(params.get("lat"));
    const lon = Number(params.get("lon"));
    const localizacao = params.get("localizacao");

    const latValida = Number.isFinite(lat) && lat >= -90 && lat <= 90;
    const lonValida = Number.isFinite(lon) && lon >= -180 && lon <= 180;
    const jaTentouLocalizar = [
      "ok",
      "negada",
      "indisponivel",
      "imprecisa",
    ].includes(localizacao);

    if ((latValida && lonValida) || jaTentouLocalizar) return;

    if (!navigator.geolocation) {
      params.set("localizacao", "indisponivel");
      router.replace(`${pathname}?${params.toString()}`);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        params.set("lat", coords.latitude.toFixed(7));
        params.set("lon", coords.longitude.toFixed(7));
        params.set("accuracy", Math.round(coords.accuracy).toString());
        params.set("localizacao", "ok");
        router.replace(`${pathname}?${params.toString()}`);
      },
      (error) => {
        params.set("localizacao", "negada");
        if (error?.code) {
          params.set("erro_geo", String(error.code));
        }
        router.replace(`${pathname}?${params.toString()}`);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }, [enabled, pathname, router, searchParams]);

  return null;
}