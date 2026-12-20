"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CHAVE_TENTATIVA_GEO = "tentativaLocalizacaoCelebracoes";

export default function CelebracoesFiltros({
  filtrosAplicados,
  opcoesFiltros,
}) {
  const router = useRouter();
  const possuiLocalizacao = Boolean(filtrosAplicados?.possui_localizacao);

  const [dia, setDia] = useState(filtrosAplicados?.dia || "");
  const [horarioInicio, setHorarioInicio] = useState(
    filtrosAplicados?.horario_inicio || ""
  );
  const [bairro, setBairro] = useState(filtrosAplicados?.bairro || "");
  const [categoria, setCategoria] = useState(filtrosAplicados?.categoria || "");
  const [lat, setLat] = useState(
    filtrosAplicados?.latitude != null ? String(filtrosAplicados.latitude) : ""
  );
  const [lng, setLng] = useState(
    filtrosAplicados?.longitude != null
      ? String(filtrosAplicados.longitude)
      : ""
  );

  const [statusTexto, setStatusTexto] = useState("");
  const [statusErro, setStatusErro] = useState(false);
  const [localizando, setLocalizando] = useState(false);

  // Mantém os inputs sincronizados quando a URL muda (ex: botão Limpar ou navegação)
  useEffect(() => {
    setDia(filtrosAplicados?.dia || "");
    setHorarioInicio(filtrosAplicados?.horario_inicio || "");
    setBairro(filtrosAplicados?.bairro || "");
    setCategoria(filtrosAplicados?.categoria || "");
    setLat(
      filtrosAplicados?.latitude != null
        ? String(filtrosAplicados.latitude)
        : ""
    );
    setLng(
      filtrosAplicados?.longitude != null
        ? String(filtrosAplicados.longitude)
        : ""
    );
  }, [filtrosAplicados]);

  function navegarComFiltros(overrides = {}) {
    const params = new URLSearchParams();

    const valores = {
      dia,
      horario_inicio: horarioInicio,
      bairro,
      categoria,
      lat,
      lng,
      ...overrides,
    };

    if (valores.dia) params.set("dia", valores.dia);
    if (valores.horario_inicio) {
      params.set("horario_inicio", valores.horario_inicio);
    }
    if (valores.bairro) params.set("bairro", valores.bairro);
    if (valores.categoria) params.set("categoria", valores.categoria);
    if (valores.lat && valores.lng) {
      params.set("lat", valores.lat);
      params.set("lng", valores.lng);
    }

    const qs = params.toString();
    router.push(qs ? `/celebracoes?${qs}` : "/celebracoes");
  }

  function solicitarLocalizacao(automatico = false) {
    if (!navigator.geolocation) {
      setStatusTexto("Seu navegador não oferece suporte à localização.");
      setStatusErro(true);
      return;
    }

    setStatusTexto("Obtendo sua localização...");
    setStatusErro(false);
    setLocalizando(true);

    navigator.geolocation.getCurrentPosition(
      (posicao) => {
        const novaLat = posicao.coords.latitude.toFixed(6);
        const novoLng = posicao.coords.longitude.toFixed(6);

        setLat(novaLat);
        setLng(novoLng);
        setStatusTexto("Localização encontrada. Atualizando resultados...");
        setStatusErro(false);
        setLocalizando(false);

        navegarComFiltros({ lat: novaLat, lng: novoLng });
      },
      (erro) => {
        let mensagem = "Não foi possível obter sua localização.";

        if (erro.code === erro.PERMISSION_DENIED) {
          mensagem =
            "A localização foi bloqueada. Autorize o acesso nas configurações do navegador.";
        } else if (erro.code === erro.POSITION_UNAVAILABLE) {
          mensagem = "Sua localização não está disponível no momento.";
        } else if (erro.code === erro.TIMEOUT) {
          mensagem = "A solicitação de localização demorou demais.";
        }

        setStatusTexto(mensagem);
        setStatusErro(true);
        setLocalizando(false);

        if (!automatico) {
          console.warn("Erro de geolocalização:", erro);
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }

  // Solicita automaticamente apenas uma vez por aba
  useEffect(() => {
    if (possuiLocalizacao) return;
    if (typeof window === "undefined") return;

    const jaTentou = sessionStorage.getItem(CHAVE_TENTATIVA_GEO);
    if (!jaTentou) {
      sessionStorage.setItem(CHAVE_TENTATIVA_GEO, "1");
      solicitarLocalizacao(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [possuiLocalizacao]);

  function handleSubmit(event) {
    event.preventDefault();
    navegarComFiltros();
  }

  const dias = opcoesFiltros?.dias || [];
  const categorias = opcoesFiltros?.categorias || [];
  const bairros = opcoesFiltros?.bairros || [];

  return (
    <>
      {/* LOCALIZAÇÃO */}
      <section
        className={`painel-localizacao ${
          possuiLocalizacao ? "painel-localizacao-ativo" : ""
        }`}
      >
        <div className="localizacao-informacao">
          <span className="localizacao-icone" aria-hidden="true">
            ◉
          </span>
          <div>
            {possuiLocalizacao ? (
              <>
                <strong>Localização ativada</strong>
                <p>
                  As próximas celebrações também consideram a distância entre
                  você e cada igreja.
                </p>
              </>
            ) : (
              <>
                <strong>Localização não ativada</strong>
                <p>
                  Ative sua localização para ver as celebrações mais próximas de
                  você.
                </p>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          className="botao-localizacao"
          id="botao-localizacao"
          disabled={localizando}
          onClick={() => solicitarLocalizacao(false)}
        >
          {localizando
            ? "Localizando..."
            : possuiLocalizacao
            ? "Atualizar localização"
            : "Usar minha localização"}
        </button>
      </section>

      <p
        id="status-localizacao"
        className={`status-localizacao ${statusErro ? "status-erro" : ""}`}
        aria-live="polite"
      >
        {statusTexto}
      </p>

      {/* FILTROS */}
      <section className="painel-filtros">
        <div className="titulo-filtros">
          <div>
            <span>Pesquisa</span>
            <h2>Filtrar celebrações</h2>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          id="formulario-filtros"
          className="formulario-filtros"
        >
          {/* Dia */}
          <div className="campo-filtro">
            <label htmlFor="dia">Dia da semana</label>
            <select
              name="dia"
              id="dia"
              value={dia}
              onChange={(e) => setDia(e.target.value)}
            >
              <option value="">Próximas celebrações</option>
              {dias.map((opcao) => (
                <option key={opcao.valor} value={opcao.valor}>
                  {opcao.label}
                </option>
              ))}
            </select>
          </div>

          {/* Horário */}
          <div className="campo-filtro">
            <label htmlFor="horario_inicio">A partir do horário</label>
            <input
              type="time"
              name="horario_inicio"
              id="horario_inicio"
              value={horarioInicio}
              onChange={(e) => setHorarioInicio(e.target.value)}
            />
          </div>

          {/* Bairro */}
          <div className="campo-filtro">
            <label htmlFor="bairro">Bairro da igreja</label>
            <select
              name="bairro"
              id="bairro"
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
            >
              <option value="">Todos os bairros</option>
              {bairros.map((itemBairro) => (
                <option key={itemBairro} value={itemBairro}>
                  {itemBairro}
                </option>
              ))}
            </select>
          </div>

          {/* Categoria */}
          <div className="campo-filtro">
            <label htmlFor="categoria">Tipo de celebração</label>
            <select
              name="categoria"
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">Todos os tipos</option>
              {categorias.map((opcao) => (
                <option key={opcao.valor} value={opcao.valor}>
                  {opcao.label}
                </option>
              ))}
            </select>
          </div>

          <div className="acoes-filtros">
            <button type="submit" className="botao-filtrar">
              Buscar celebrações
            </button>
            <Link href="/celebracoes" className="botao-secundario">
              Limpar
            </Link>
          </div>
        </form>
      </section>
    </>
  );
}