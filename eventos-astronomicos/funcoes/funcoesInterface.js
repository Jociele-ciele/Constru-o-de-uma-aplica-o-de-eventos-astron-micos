const {
  obterHemisferio,
  obterNivelIntensidade,
  formatarPeriodo
} = require('./funcoesLogicas');

const LARGURA_NOME = 28;
const LARGURA_INTENSIDADE = 16;
const LARGURA_HEMISFERIO = 12;

function coluna(texto, largura) {
  return String(texto).padEnd(largura, ' ');
}

function exibirTituloPrincipal() {
  console.log('Observatório de meteoros');
}

function exibirCabecalhoTabela() {
  const linha =
    coluna('NOME DA CHUVA', LARGURA_NOME) +
    '- ' + coluna('INTENSIDADE', LARGURA_INTENSIDADE) +
    '- ' + coluna('HEMISFÉRIO', LARGURA_HEMISFERIO) +
    '- PERÍODO';
  console.log(linha);
}

function formatarLinhaChuva(chuva) {
  const intensidade = obterNivelIntensidade(chuva.intensidade);
  const hemisferio = obterHemisferio(chuva.declinacao);
  const periodo = formatarPeriodo(chuva.inicio, chuva.fim);

  return (
    coluna(chuva.nome, LARGURA_NOME) +
    '- ' + coluna(intensidade, LARGURA_INTENSIDADE) +
    '- ' + coluna(hemisferio, LARGURA_HEMISFERIO) +
    '- ' + periodo
  );
}

function exibirListaChuvas(chuvas) {
  chuvas.forEach((chuva) => {
    console.log(formatarLinhaChuva(chuva));
  });
}

function exibirChuvasDeHoje(chuvas) {
  if (chuvas.length === 0) {
    console.log('Nenhuma chuva de meteoros passando no momento');
    return;
  }

  console.log(
    `Encontramos ${chuvas.length} chuva${chuvas.length > 1 ? 's' : ''} de meteoros que podem ser vistas hoje`
  );
  console.log('');
  exibirCabecalhoTabela();
  exibirListaChuvas(chuvas);
}

function exibirProximasChuvas(chuvas) {
  if (chuvas.length === 0) {
    return;
  }

  console.log('');
  console.log('Agenda das próximas chuvas de meteoros:');
  console.log('');
  exibirCabecalhoTabela();
  exibirListaChuvas(chuvas);
}

module.exports = {
  exibirTituloPrincipal,
  exibirChuvasDeHoje,
  exibirProximasChuvas
};
