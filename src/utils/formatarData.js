export default function formatarData(dataISO) {
  if (!dataISO || typeof dataISO !== 'string') return "";

  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const [ano, mes, dia] = dataISO.split('-');
  const nomeMes = meses[parseInt(mes, 10) - 1];
  const diaFormatado = parseInt(dia, 10);

  return `${diaFormatado} de ${nomeMes}`;
}
