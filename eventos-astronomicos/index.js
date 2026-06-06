const { chuvasVisiveisHoje, chuvasProximosDoisMeses } = require('./data/chuva-de-meteoros');
const {
  filtrarChuvasAtivas,
  filtrarChuvasFuturas,
  unirListas
} = require('./funcoes/funcoesLogicas');
const {
  exibirTituloPrincipal,
  exibirChuvasDeHoje,
  exibirProximasChuvas
} = require('./funcoes/funcoesInterface');

const todasAsChuvas = unirListas(chuvasVisiveisHoje, chuvasProximosDoisMeses);

// Troque para new Date() para usar a data de hoje
const dataReferencia = new Date(2026, 3, 20);

const chuvasHoje = filtrarChuvasAtivas(todasAsChuvas, dataReferencia);
const proximasChuvas = filtrarChuvasFuturas(chuvasProximosDoisMeses, dataReferencia);

exibirTituloPrincipal();
console.log('');
exibirChuvasDeHoje(chuvasHoje);
exibirProximasChuvas(proximasChuvas);
