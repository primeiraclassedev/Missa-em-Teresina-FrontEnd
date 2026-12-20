"use client";

import { useState, useMemo } from "react";
import { MANDAMENTOS, OPCOES_ULTIMA_CONFISSAO } from "@/data/exameData";
import ConfessionScript from "./ConfessionScript";

const PECADO_OCULTO = {
  id: "ultima-confissao-pecado-oculto",
  question: "Escondi algum pecado mortal por vergonha?",
  statement: "Escondi pecados mortais por vergonha em confissões anteriores.",
};

export default function ExameInterativo() {
  const [openAccordions, setOpenAccordions] = useState(["ultima-confissao"]);
  const [lastTime, setLastTime] = useState(OPCOES_ULTIMA_CONFISSAO[0].value);
  const [checkedItems, setCheckedItems] = useState({});

  const toggleAccordion = (id) => {
    setOpenAccordions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCheck = (id, statement) => {
    setCheckedItems((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = statement;
      }
      return next;
    });
  };

  const scriptText = useMemo(() => {
    const statements = Object.values(checkedItems);
    const sinsList = statements.map((s) => `• ${s}`).join("\n");

    return `Abençoe-me, Padre, porque pequei.
Minha última confissão foi ${lastTime}.

${sinsList ? `${sinsList}\n\n` : ""}Estes são os pecados de que me lembro. Peço o perdão, a penitência e a absolvição de Deus.`;
  }, [lastTime, checkedItems]);

  const handleClear = () => {
    if (
      window.confirm(
        "Deseja limpar todas as marcações? Isso não pode ser desfeito."
      )
    ) {
      setCheckedItems({});
      setLastTime(OPCOES_ULTIMA_CONFISSAO[0].value);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* SEÇÃO: ÚLTIMA CONFISSÃO */}
      <div
        className={`accordion ${
          openAccordions.includes("ultima-confissao") ? "active" : ""
        }`}
      >
        <button
          type="button"
          className="accordion-header"
          onClick={() => toggleAccordion("ultima-confissao")}
        >
          Sobre a última confissão
        </button>
        <div className="accordion-content">
          <div className="form-group">
            <label className="select-label" htmlFor="last-time">
              Quando ocorreu a sua última confissão?
            </label>
            <select
              id="last-time"
              value={lastTime}
              onChange={(e) => setLastTime(e.target.value)}
            >
              {OPCOES_ULTIMA_CONFISSAO.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <label className="checkbox-item">
            <input
              type="checkbox"
              className="sin-check"
              checked={Boolean(checkedItems[PECADO_OCULTO.id])}
              onChange={() =>
                toggleCheck(PECADO_OCULTO.id, PECADO_OCULTO.statement)
              }
            />
            <span className="checkbox-text">{PECADO_OCULTO.question}</span>
          </label>
        </div>
      </div>

      {/* MANDAMENTOS */}
      {MANDAMENTOS.map((mandamento) => {
        const isOpen = openAccordions.includes(mandamento.id);

        return (
          <div
            key={mandamento.id}
            className={`accordion ${isOpen ? "active" : ""}`}
          >
            <button
              type="button"
              className="accordion-header"
              onClick={() => toggleAccordion(mandamento.id)}
            >
              {mandamento.title}
            </button>
            <div className="accordion-content">
              {mandamento.items.map((item) => (
                <label key={item.id} className="checkbox-item">
                  <input
                    type="checkbox"
                    className="sin-check"
                    checked={Boolean(checkedItems[item.id])}
                    onChange={() => toggleCheck(item.id, item.statement)}
                  />
                  <span className="checkbox-text">{item.question}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}

      {/* ROTEIRO FINAL */}
      <ConfessionScript scriptText={scriptText} onClear={handleClear} />
    </>
  );
}