import type {
  PontoEquilibrioInput,
  PontoEquilibrioOutput,
} from '../types/boi.types';

const ARROBA_KG = 15;

function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonNegativeInteger(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    Number.isInteger(value) &&
    value >= 0
  );
}

export function calcularPontoEquilibrio(
  input: PontoEquilibrioInput
): PontoEquilibrioOutput {
  const alertas: string[] = [];

  const {
    custoTotal,
    custoCompraTotal,
    custosOperacionaisTotal,
    arrobasEsperadasVenda,
    quantidadeCabecas,
    pesoFinalMedioKg,
    precoVendaAtualArroba,
    margemDesejadaPercentual = 0,
  } = input;

  let custoTotalCalculado = custoTotal;

  if (!isPositiveNumber(custoTotalCalculado)) {
    const compra = isPositiveNumber(custoCompraTotal) ? custoCompraTotal : 0;
    const operacionais = isPositiveNumber(custosOperacionaisTotal)
      ? custosOperacionaisTotal
      : 0;

    custoTotalCalculado = compra + operacionais;

    if (custoTotalCalculado <= 0) {
      throw new Error(
        'Informe o custo total ou então custo de compra + custos operacionais.'
      );
    }
  }

  const custoCompra = isPositiveNumber(custoCompraTotal) ? custoCompraTotal : 0;
  const custosOperacionais = isPositiveNumber(custosOperacionaisTotal)
    ? custosOperacionaisTotal
    : 0;

  let arrobasCalculadas = arrobasEsperadasVenda;

  if (!isPositiveNumber(arrobasCalculadas)) {
    if (isPositiveNumber(pesoFinalMedioKg) && isNonNegativeInteger(quantidadeCabecas) && quantidadeCabecas > 0) {
      arrobasCalculadas = round((pesoFinalMedioKg * quantidadeCabecas) / ARROBA_KG);
      alertas.push(
        'Arrobas calculadas com base no peso final médio e na quantidade de cabeças.'
      );
    } else {
      throw new Error(
        'Informe as arrobas esperadas de venda ou o peso final médio + quantidade de cabeças.'
      );
    }
  }

  if (arrobasCalculadas <= 0) {
    throw new Error('As arrobas esperadas de venda devem ser maiores que zero.');
  }

  if (isPositiveNumber(margemDesejadaPercentual) && margemDesejadaPercentual < 0) {
    throw new Error('A margem desejada não pode ser negativa.');
  }

  const precoEquilibrioArroba = round(custoTotalCalculado / arrobasCalculadas);
  const precoEquilibrioKg = round(precoEquilibrioArroba / ARROBA_KG);

  let precoEquilibrioCabeca = 0;
  if (isNonNegativeInteger(quantidadeCabecas) && quantidadeCabecas > 0) {
    precoEquilibrioCabeca = round(custoTotalCalculado / quantidadeCabecas);
  } else if (isPositiveNumber(pesoFinalMedioKg)) {
    precoEquilibrioCabeca = round((pesoFinalMedioKg / ARROBA_KG) * precoEquilibrioArroba);
  }

  const margemNum = isPositiveNumber(margemDesejadaPercentual)
    ? margemDesejadaPercentual
    : 0;

  const precoMetaArroba = round(
    (custoTotalCalculado * (1 + margemNum / 100)) / arrobasCalculadas
  );
  const precoMetaKg = round(precoMetaArroba / ARROBA_KG);
  const precoMetaCabeca = round(precoMetaArroba * (pesoFinalMedioKg ? pesoFinalMedioKg / ARROBA_KG : 0));

  let receitaNoPrecoAtual: number | undefined;
  let lucroNoPrecoAtual: number | undefined;
  let margemNoPrecoAtual: number | undefined;
  let diferencaParaPrecoAtual: number | undefined;

  if (isPositiveNumber(precoVendaAtualArroba)) {
    receitaNoPrecoAtual = round(arrobasCalculadas * precoVendaAtualArroba);
    lucroNoPrecoAtual = round(receitaNoPrecoAtual - custoTotalCalculado);
    margemNoPrecoAtual =
      receitaNoPrecoAtual > 0 ? round((lucroNoPrecoAtual / receitaNoPrecoAtual) * 100) : 0;
    diferencaParaPrecoAtual = round(precoVendaAtualArroba - precoEquilibrioArroba);
  }

  let situacao = 'Ponto de equilíbrio calculado com sucesso.';

  if (precoVendaAtualArroba !== undefined && precoVendaAtualArroba < precoEquilibrioArroba) {
    situacao = 'Preço atual abaixo do ponto de equilíbrio.';
    alertas.push('No preço atual, a operação tende a dar prejuízo.');
  } else if (
    precoVendaAtualArroba !== undefined &&
    precoVendaAtualArroba >= precoEquilibrioArroba &&
    (margemNoPrecoAtual ?? 0) < margemNum
  ) {
    situacao = 'Preço atual cobre o custo, mas não a margem desejada.';
    alertas.push('A venda atual cobre o custo, mas não entrega a margem desejada.');
  } else if (precoVendaAtualArroba !== undefined) {
    situacao = 'Preço atual acima do ponto de equilíbrio.';
  }

  if (margemNum > 0) {
    alertas.push(`Margem desejada informada: ${margemNum}%.`);
  }

  return {
    custoTotal: round(custoTotalCalculado),
    custoCompraTotal: round(custoCompra),
    custosOperacionaisTotal: round(custosOperacionais),

    arrobasEsperadasVenda: round(arrobasCalculadas),
    quantidadeCabecas:
      isNonNegativeInteger(quantidadeCabecas) && quantidadeCabecas > 0
        ? quantidadeCabecas
        : undefined,
    pesoFinalMedioKg: isPositiveNumber(pesoFinalMedioKg)
      ? round(pesoFinalMedioKg)
      : undefined,

    precoEquilibrioArroba,
    precoEquilibrioKg,
    precoEquilibrioCabeca,

    precoMetaArroba,
    precoMetaKg,
    precoMetaCabeca,

    precoVendaAtualArroba: isPositiveNumber(precoVendaAtualArroba)
      ? round(precoVendaAtualArroba)
      : undefined,
    receitaNoPrecoAtual,
    lucroNoPrecoAtual,
    margemNoPrecoAtual,
    diferencaParaPrecoAtual,

    margemDesejadaPercentual: round(margemNum),
    situacao,
    alertas,
  };
}