// components/RegisterSW.jsx
"use client";

import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/service-worker.js")
          .then(() => console.log("Service Worker registrado com sucesso."))
          .catch((error) =>
            console.log("Erro ao registrar Service Worker:", error)
          );
      });
    }
  }, []);

  return null;
}