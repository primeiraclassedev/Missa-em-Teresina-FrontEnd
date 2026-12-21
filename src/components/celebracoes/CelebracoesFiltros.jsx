"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Field";
import Icon from "@/components/ui/Icon";

const CHAVE_TENTATIVA_GEO = "tentativaLocalizacaoCelebracoes";

function FiltrosConteudo({ filtrosAplicados, opcoesFiltros }) {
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
  const autoTentouRef = useRef(false);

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

  // Solicita automaticamente apenas uma vez por aba (fora do corpo do efeito).
  useEffect(() => {
    if (possuiLocalizacao || autoTentouRef.current) return;
    if (typeof window === "undefined") return;

    const jaTentou = sessionStorage.getItem(CHAVE_TENTATIVA_GEO);
    if (jaTentou) return;

    autoTentouRef.current = true;
    sessionStorage.setItem(CHAVE_TENTATIVA_GEO, "1");

    const timer = setTimeout(() => solicitarLocalizacao(true), 0);
    return () => clearTimeout(timer);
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
            <Icon name="mapPin" size={22} />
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
        <Button
          type="button"
          id="botao-localizacao"
          variant="secondary"
          loading={localizando}
          onClick={() => solicitarLocalizacao(false)}
          icon={<Icon name="mapPin" size={18} />}
        >
          {localizando
            ? "Localizando..."
            : possuiLocalizacao
            ? "Atualizar localização"
            : "Usar minha localização"}
        </Button>
      </section>

      <p
        id="status-localizacao"
        className={`status-localizacao ${statusErro ? "status-erro" : ""}`}
        role={statusErro ? "alert" : "status"}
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
          <div className="campo-filtro">
            <Field id="dia" label="Dia da semana">
              {(props) => (
                <Select
                  {...props}
                  name="dia"
                  value={dia}
                  onChange={(e) => setDia(e.target.value)}
                >
                  <option value="">Próximas celebrações</option>
                  {dias.map((opcao) => (
                    <option key={opcao.valor} value={opcao.valor}>
                      {opcao.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
          </div>

          <div className="campo-filtro">
            <Field id="horario_inicio" label="A partir do horário">
              {(props) => (
                <Input
                  {...props}
                  type="time"
                  name="horario_inicio"
                  value={horarioInicio}
                  onChange={(e) => setHorarioInicio(e.target.value)}
                />
              )}
            </Field>
          </div>

          <div className="campo-filtro">
            <Field id="bairro" label="Bairro da igreja">
              {(props) => (
                <Select
                  {...props}
                  name="bairro"
                  value={bairro}
                  onChange={(e) => setBairro(e.target.value)}
                >
                  <option value="">Todos os bairros</option>
                  {bairros.map((itemBairro) => (
                    <option key={itemBairro} value={itemBairro}>
                      {itemBairro}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
          </div>

          <div className="campo-filtro">
            <Field id="categoria" label="Tipo de celebração">
              {(props) => (
                <Select
                  {...props}
                  name="categoria"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  <option value="">Todos os tipos</option>
                  {categorias.map((opcao) => (
                    <option key={opcao.valor} value={opcao.valor}>
                      {opcao.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
          </div>

          <div className="acoes-filtros">
            <Button type="submit" className="botao-filtrar" fullWidth>
              Buscar celebrações
            </Button>
            <Button
              href="/celebracoes"
              variant="secondary"
              className="botao-secundario"
            >
              Limpar
            </Button>
          </div>
        </form>
      </section>
    </>
  );
}

/**
 * A `key` abaixo remonta o formulário sempre que os filtros aplicados mudam
 * (ex.: botão Limpar ou navegação), mantendo os campos sincronizados com a URL
 * sem precisar de setState dentro de useEffect.
 */
export default function CelebracoesFiltros({ filtrosAplicados, opcoesFiltros }) {
  const assinatura = JSON.stringify({
    dia: filtrosAplicados?.dia || "",
    horario_inicio: filtrosAplicados?.horario_inicio || "",
    bairro: filtrosAplicados?.bairro || "",
    categoria: filtrosAplicados?.categoria || "",
    lat: filtrosAplicados?.latitude ?? null,
    lng: filtrosAplicados?.longitude ?? null,
    possui: Boolean(filtrosAplicados?.possui_localizacao),
  });

  return (
    <FiltrosConteudo
      key={assinatura}
      filtrosAplicados={filtrosAplicados}
      opcoesFiltros={opcoesFiltros}
    />
  );
}
