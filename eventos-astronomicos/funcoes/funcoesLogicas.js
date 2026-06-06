function dataParaNumero(dataTexto) {
  const [mes, dia] = dataTexto.split('/').map(Number);
  return mes * 100 + dia;
}

function estaNoPeriodo(inicio, fim, referencia) {
  const inicioNum = dataParaNumero(inicio);
  const fimNum = dataParaNumero(fim);
  const refNum = dataParaNumero(referencia);

  if (inicioNum <= fimNum) {
    return refNum >= inicioNum && refNum <= fimNum;
  }

  return refNum >= inicioNum || refNum <= fimNum;
}

function dataAtualFormatada(data = new Date()) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${mes}/${dia}`;
}

function obterHemisferio(declinacao) {
  return declinacao < 0 ? 'Sul' : 'Norte';
}

function obterNivelIntensidade(intensidade) {
  const texto = intensidade.toLowerCase();

  if (texto.includes('irregular')) {
    return '(Irregular)';
  }

  if (texto.includes('forte')) {
    return '3 (Forte)';
  }

  if (texto.includes('média') || texto.includes('media')) {
    return '2 (Média)';
  }

  if (texto.includes('fraca')) {
    return '1 (Fraca)';
  }

  return intensidade;
}

function formatarDataExibicao(dataTexto) {
  const [mes, dia] = dataTexto.split('/');
  return `${dia}/${mes}`;
}

function formatarPeriodo(inicio, fim) {
  return `${formatarDataExibicao(inicio)} à ${formatarDataExibicao(fim)}`;
}

function filtrarChuvasAtivas(chuvas, dataReferencia) {
  const hoje = dataAtualFormatada(dataReferencia);
  return chuvas.filter((chuva) => estaNoPeriodo(chuva.inicio, chuva.fim, hoje));
}

function filtrarChuvasFuturas(chuvas, dataReferencia) {
  const hojeNum = dataParaNumero(dataAtualFormatada(dataReferencia));

  return chuvas.filter((chuva) => {
    const inicioNum = dataParaNumero(chuva.inicio);
    const ativaHoje = estaNoPeriodo(chuva.inicio, chuva.fim, dataAtualFormatada(dataReferencia));
    return !ativaHoje && inicioNum > hojeNum;
  });
}

function unirListas(...listas) {
  return listas.flat();
}

module.exports = {
  dataAtualFormatada,
  obterHemisferio,
  obterNivelIntensidade,
  formatarPeriodo,
  filtrarChuvasAtivas,
  filtrarChuvasFuturas,
  unirListas
};
