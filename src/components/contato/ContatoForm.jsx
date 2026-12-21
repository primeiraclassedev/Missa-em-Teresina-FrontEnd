"use client";

import { useState } from "react";
import { enviarContato } from "@/services/api";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";

const ESTADO_INICIAL = {
  nome: "",
  email: "",
  telefone: "",
  mensagem: "",
};

function extrairErrosCampo(details) {
  if (!details || typeof details !== "object") return {};
  const base =
    details.contato && typeof details.contato === "object"
      ? details.contato
      : details;
  const erros = {};
  for (const campo of ["nome", "email", "telefone", "mensagem"]) {
    const valor = base[campo];
    if (Array.isArray(valor) && valor[0]) erros[campo] = String(valor[0]);
    else if (typeof valor === "string" && valor) erros[campo] = valor;
  }
  return erros;
}

function validar(formData) {
  const erros = {};
  if (!formData.nome.trim()) {
    erros.nome = "Informe seu nome.";
  }
  if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
    erros.email = "Informe um e-mail válido.";
  }
  if (!formData.email.trim() && !formData.telefone.trim()) {
    erros.email = "Informe pelo menos um meio de contato: e-mail ou telefone.";
  }
  if (!formData.mensagem.trim()) {
    erros.mensagem = "A mensagem não pode ficar vazia.";
  }
  return erros;
}

/**
 * Formulário de contato único, usado na Home (ContactSection) e em /contato.
 */
export default function ContatoForm({ idPrefix = "contato", className = "" }) {
  const [formData, setFormData] = useState(ESTADO_INICIAL);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState({ tipo: "", texto: "" });
  const [errosCampo, setErrosCampo] = useState({});

  const id = (campo) => `${idPrefix}-${campo}`;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errosCampo[name]) {
      setErrosCampo((prev) => {
        const novos = { ...prev };
        delete novos[name];
        return novos;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ tipo: "", texto: "" });

    const errosValidacao = validar(formData);
    if (Object.keys(errosValidacao).length > 0) {
      setErrosCampo(errosValidacao);
      setStatus({
        tipo: "erro",
        texto: "Revise os campos destacados antes de enviar.",
      });
      return;
    }

    setErrosCampo({});
    setEnviando(true);

    try {
      await enviarContato({
        nome: formData.nome.trim(),
        email: formData.email.trim() || null,
        telefone: formData.telefone.trim() || null,
        mensagem: formData.mensagem.trim(),
      });
      setStatus({
        tipo: "sucesso",
        texto: "Mensagem enviada com sucesso! Em breve entraremos em contato.",
      });
      setFormData(ESTADO_INICIAL);
    } catch (error) {
      const errosServidor = extrairErrosCampo(error.details);
      if (Object.keys(errosServidor).length > 0) {
        setErrosCampo(errosServidor);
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
    <form
      onSubmit={handleSubmit}
      className={`ui-form ${className}`.trim()}
      noValidate
    >
      {status.texto && (
        <Alert variant={status.tipo === "sucesso" ? "success" : "error"}>
          {status.texto}
        </Alert>
      )}

      <Field id={id("nome")} label="Nome completo" error={errosCampo.nome} required>
        {(props) => (
          <Input
            {...props}
            type="text"
            name="nome"
            autoComplete="name"
            placeholder="Ex.: João Silva"
            value={formData.nome}
            onChange={handleChange}
            disabled={enviando}
          />
        )}
      </Field>

      <div className="ui-form__row">
        <Field id={id("email")} label="E-mail" error={errosCampo.email}>
          {(props) => (
            <Input
              {...props}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={handleChange}
              disabled={enviando}
            />
          )}
        </Field>

        <Field id={id("telefone")} label="Telefone" error={errosCampo.telefone}>
          {(props) => (
            <Input
              {...props}
              type="tel"
              name="telefone"
              autoComplete="tel"
              placeholder="(86) 99999-9999"
              value={formData.telefone}
              onChange={handleChange}
              disabled={enviando}
            />
          )}
        </Field>
      </div>

      <Field
        id={id("mensagem")}
        label="Mensagem"
        error={errosCampo.mensagem}
        required
      >
        {(props) => (
          <Textarea
            {...props}
            name="mensagem"
            rows={6}
            placeholder="Como podemos ajudar?"
            value={formData.mensagem}
            onChange={handleChange}
            disabled={enviando}
          />
        )}
      </Field>

      <Button type="submit" loading={enviando} loadingText="Enviando..." fullWidth>
        Enviar mensagem
      </Button>
    </form>
  );
}
