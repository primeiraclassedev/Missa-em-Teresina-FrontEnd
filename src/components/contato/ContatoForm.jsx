"use client";

import { useState } from "react";
import { enviarContato } from "@/services/api";

const estadoInicial = {
  nome: "",
  email: "",
  telefone: "",
  mensagem: "",
};

export default function ContatoForm() {
  const [formData, setFormData] = useState(estadoInicial);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState({ tipo: "", texto: "" });
  const [errosCampo, setErrosCampo] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Limpa o erro específico do campo enquanto o usuário digita
    if (errosCampo[name]) {
      setErrosCampo((prev) => {
        const novosErros = { ...prev };
        delete novosErros[name];
        return novosErros;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setEnviando(true);
    setStatus({ tipo: "", texto: "" });
    setErrosCampo({});

    try {
      await enviarContato(formData);
      setStatus({
        tipo: "sucesso",
        texto: "Mensagem enviada com sucesso! Em breve entraremos em contato.",
      });
      setFormData(estadoInicial);
    } catch (error) {
      // Aproveita error.details retornado pelo enviarContato (DRF)
      if (error.details && typeof error.details === "object") {
        setErrosCampo(error.details);
      }

      setStatus({
        tipo: "erro",
        texto:
          error.message ||
          "Não foi possível enviar. Verifique os dados e tente novamente.",
      });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="main-contact-form" noValidate={false}>
      {status.texto && (
        <div
          className={`form-alert ${
            status.tipo === "sucesso" ? "alert-success" : "alert-error"
          }`}
          role="alert"
          style={{
            padding: "12px 16px",
            marginBottom: "20px",
            borderRadius: "8px",
            backgroundColor: status.tipo === "sucesso" ? "#e6f4ea" : "#fce8e6",
            color: status.tipo === "sucesso" ? "#1e4620" : "#c5221f",
          }}
        >
          {status.texto}
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nome">Nome Completo</label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Seu nome aqui"
            value={formData.nome}
            onChange={handleChange}
            required
            disabled={enviando}
          />
          {errosCampo.nome?.[0] && (
            <small className="field-error" style={{ color: "#c5221f" }}>
              {errosCampo.nome[0]}
            </small>
          )}
        </div>
      </div>

      <div className="form-row flex-row">
        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={enviando}
          />
          {errosCampo.email?.[0] && (
            <small className="field-error" style={{ color: "#c5221f" }}>
              {errosCampo.email[0]}
            </small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="telefone">Telefone</label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            placeholder="(86) 99999-9999"
            value={formData.telefone}
            onChange={handleChange}
            disabled={enviando}
          />
          {errosCampo.telefone?.[0] && (
            <small className="field-error" style={{ color: "#c5221f" }}>
              {errosCampo.telefone[0]}
            </small>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={6}
          placeholder="Como podemos ajudar?"
          value={formData.mensagem}
          onChange={handleChange}
          required
          disabled={enviando}
        />
        {errosCampo.mensagem?.[0] && (
          <small className="field-error" style={{ color: "#c5221f" }}>
            {errosCampo.mensagem[0]}
          </small>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-gold full-width"
        disabled={enviando}
      >
        {enviando ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  );
}