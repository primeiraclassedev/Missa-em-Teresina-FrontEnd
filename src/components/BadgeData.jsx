"use client";

import { useEffect, useState } from "react";

export default function BadgeData({ proximaDataIso, proximaDataBr }) {
  const textoPadrao = proximaDataBr ? proximaDataBr.slice(0, 5) : proximaDataIso || "";
  const [label, setLabel] = useState(textoPadrao);

  useEffect(() => {
    if (!proximaDataIso) return;

    const hoje = new Date();
    const amanha = new Date();
    amanha.setDate(hoje.getDate() + 1);

    const isoLocal = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;

    if (proximaDataIso === isoLocal(hoje)) {
      setLabel("Hoje");
    } else if (proximaDataIso === isoLocal(amanha)) {
      setLabel("Amanhã");
    } else {
      setLabel(textoPadrao);
    }
  }, [proximaDataIso, textoPadrao]);

  return <>{label}</>;
}