const MEDIA_BASE_URL = "https://missaemteresina.com.br";
const IMAGEM_PADRAO = "/img/logo_missa_em_teresina.png";

function formatarHorario(horario) {
  if (!horario) return "";
  const [hora, minuto] = horario.split(":");
  return minuto === "00" ? `${hora}h` : `${hora}h${minuto}`;
}

function resolverUrlImagem(url) {
  if (!url) return IMAGEM_PADRAO;

  // Se já for uma URL completa (http:// ou https://), usa direto
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  // Se for caminho relativo do Django (/media/...), adiciona o domínio
  if (url.startsWith("/")) {
    return `${MEDIA_BASE_URL}${url}`;
  }

  return `${MEDIA_BASE_URL}/${url}`;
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