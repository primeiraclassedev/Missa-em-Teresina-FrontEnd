import { IMAGEM_PADRAO, mediaUrl } from "@/config/site";

function formatarHorario(horario) {
  if (!horario) return "";
  const [hora, minuto] = horario.split(":");
  return minuto === "00" ? `${hora}h` : `${hora}h${minuto}`;
}

function resolverUrlImagem(url) {
  return mediaUrl(url) || IMAGEM_PADRAO;
}

export function mapearCelebracaoParaCard(item) {
  const { igreja } = item;

  return {
    slug: igreja.slug,
    nome: igreja.nome,
    imagem: resolverUrlImagem(igreja.imagem_url),
    proximaDataIso: item.proxima_data_iso,
    proximaDataBr: item.proxima_data,
    horario: formatarHorario(item.horario_inicio),
    bairro: igreja.bairro,
    endereco: igreja.endereco,
    lat: igreja.latitude,
    lon: igreja.longitude,
    distanciaKm: igreja.distancia_km,
  };
}
