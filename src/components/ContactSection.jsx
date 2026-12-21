"use client";

import { useState } from "react";
import { enviarContato } from "@/services/api";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });
  const [status, setStatus] = useState(null); // null | "enviando" | "sucesso" | "erro"
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback("");

    // Validação rápida no front para alinhar com o ContatoSerializer
    if (!formData.email.trim() && !formData.telefone.trim()) {
      setStatus("erro");
      setFeedback("Informe pelo menos um meio de contato: e-mail ou telefone.");
      return;
    }

    if (!formData.mensagem.trim()) {
      setStatus("erro");
      setFeedback("A mensagem não pode ficar vazia.");
      return;
    }

    setStatus("enviando");

    try {
      const payload = {
        nome: formData.nome.trim(),
        email: formData.email.trim() || null,
        telefone: formData.telefone.trim() || null,
        mensagem: formData.mensagem.trim(),
      };

      const res = await enviarContato(payload);

      setStatus("sucesso");
      setFeedback(res?.mensagem || "Contato enviado com sucesso.");
      setFormData({ nome: "", email: "", telefone: "", mensagem: "" });
    } catch (err) {
      setStatus("erro");
      setFeedback(
        err?.message || "Não foi possível enviar. Tente novamente."
      );
    }
  };

  return (
    <section id="contato" className="hc-section section-padding">
      <div className="container">
        <div className="hc-wrapper">
          <div className="hc-info-column">
            <div className="hc-header">
              <span className="hc-subtitle">Canais de apoio</span>
              <h2 className="hc-title">Fale conosco</h2>
              <p className="hc-description">
                Dúvidas, sugestões ou atualizações de horários? Estamos prontos
                para ouvir você.
              </p>
            </div>

            <div className="hc-info-list">
              <div className="hc-info-item">
                <span className="hc-icon">📧</span>
                <div className="hc-info-text">
                  <strong>E-mail</strong>
                  <p>contato@missaemteresina.com.br</p>
                </div>
              </div>

              <div className="hc-info-item">
                <span className="hc-icon">📱</span>
                <div className="hc-info-text">
                  <strong>Redes sociais</strong>
                  <p>@missaemteresina</p>
                </div>
              </div>
            </div>

            <div className="hc-alert-box">
              <p>
                <strong>Aviso:</strong> para atualizações de horários, informe o
                nome da paróquia e o bairro.
              </p>
            </div>
          </div>

          <div className="hc-form-card">
            <form onSubmit={handleSubmit} className="hc-form">
              <div className="hc-form-group">
                <label htmlFor="hc-name">Nome completo</label>
                <input
                  type="text"
                  id="hc-name"
                  name="nome"
                  placeholder="Ex.: João Silva"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="hc-form-row">
                <div className="hc-form-group">
                  <label htmlFor="hc-email">E-mail</label>
                  <input
                    type="email"
                    id="hc-email"
                    name="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="hc-form-group">
                  <label htmlFor="hc-tel">Telefone</label>
                  <input
                    type="tel"
                    id="hc-tel"
                    name="telefone"
                    placeholder="(86) 99999-9999"
                    value={formData.telefone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="hc-form-group">
                <label htmlFor="hc-message">Mensagem</label>
                <textarea
                  id="hc-message"
                  name="mensagem"
                  rows="5"
                  placeholder="Como podemos ajudar?"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="hc-btn-submit"
                disabled={status === "enviando"}
              >
                {status === "enviando" ? "Enviando..." : "Enviar mensagem"}
              </button>

              {status === "sucesso" && (
                <p role="status" className="form-alert alert-success">
                  {feedback}
                </p>
              )}
              {status === "erro" && (
                <p role="alert" className="form-alert alert-error">
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}