"use client";

import { useSyncExternalStore } from "react";

const semInscricao = () => () => {};
const getServerSnapshot = () => null;

function isoLocal(data) {
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(data.getDate()).padStart(2, "0")}`;
}

function getHojeIso() {
  return isoLocal(new Date());
}

export default function BadgeData({ proximaDataIso, proximaDataBr }) {
  const textoPadrao = proximaDataBr
    ? proximaDataBr.slice(0, 5)
    : proximaDataIso || "";

  // No servidor usa o texto padrão; no cliente atualiza para "Hoje"/"Amanhã".
  const hojeIso = useSyncExternalStore(
    semInscricao,
    getHojeIso,
    getServerSnapshot
  );

  let label = textoPadrao;

  if (proximaDataIso && hojeIso) {
    const amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);

    if (proximaDataIso === hojeIso) {
      label = "Hoje";
    } else if (proximaDataIso === isoLocal(amanha)) {
      label = "Amanhã";
    }
  }

  return <>{label}</>;
}
