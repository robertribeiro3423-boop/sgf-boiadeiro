import type {
  ApuracaoAnualInput,
  ApuracaoAnualOutput,
} from '../types/boi.types';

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

function normalizeMoney(value: number | undefined, fieldName: string): number {
  if (value === undefined) return 0;

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Campo inválido: ${fieldName}`);
  }

  if (value < 0) {
    throw new Error(`O campo ${fieldName} deve ser zero ou positivo.`);
  }

  return round(value);
}

export function calcularApuracaoAnual(
  input: ApuracaoAnualInput
): ApuracaoAnualOutput {
  const alertas: string[] = [];

  const {
    ano,
    receitaVendaTotal,
    receitaOutrasTotal,
    custoCompraTotal,
    custoSuplementacaoTotal,
    custoPastoTotal,
    custoMaoObraTotal,
    custoSanidadeTotal,
    custoAdministrativoTotal,
    custoFinanceiroTotal,
    custoLogisticaTotal,
    custoImpostosTotal,
    depreciacaoTotal,
    perdasTotal,
    outrosCustosTotal,
    quantidadeCabecas,
    quantidadeLotes,
  } = input;

  if (!isPositiveNumber(receitaVendaTotal)) {
    throw new Error('A receita de venda total deve ser maior que zero.');
  }

  if (ano !== undefined && (!Number.isFinite(ano) || ano < 0)) {
    throw new Error('Ano inválido.');
  }

  if (
    quantidadeCabecas !== undefined &&
    (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0)
  ) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (
    quantidadeLotes !== undefined &&
    (!isNonNegativeInteger(quantidadeLotes) || quantidadeLotes === 0)
  ) {
    throw new Error('Quantidade de lotes deve ser um inteiro maior que zero.');
  }

  const receitaVenda = round(receitaVendaTotal);
  const receitaOutras = normalizeMoney(receitaOutrasTotal, 'Receita outras');
  const receitaBrutaTotal = round(receitaVenda + receitaOutras);

  const cCompra = normalizeMoney(custoCompraTotal, 'Custo de compra');
  const cSuplementacao = normalizeMoney(
    custoSuplementacaoTotal,
    'Custo de suplementação'
  );
  const cPasto = normalizeMoney(custoPastoTotal, 'Custo de pasto');
  const cMaoObra = normalizeMoney(custoMaoObraTotal, 'Custo de mão de obra');
  const cSanidade = normalizeMoney(custoSanidadeTotal, 'Custo de sanidade');
  const cAdministrativo = normalizeMoney(
    custoAdministrativoTotal,
    'Custo administrativo'
  );
  const cFinanceiro = normalizeMoney(custoFinanceiroTotal, 'Custo financeiro');
  const cLogistica = normalizeMoney(custoLogisticaTotal, 'Custo de logística');
  const cImpostos = normalizeMoney(custoImpostosTotal, 'Custo de impostos');
  const cDepreciacao = normalizeMoney(depreciacaoTotal, 'Depreciação');
  const cPerdas = normalizeMoney(perdasTotal, 'Perdas');
  const cOutros = normalizeMoney(outrosCustosTotal, 'Outros custos');

  const custoOperacionalTotal = round(
    cSuplementacao +
      cPasto +
      cMaoObra +
      cSanidade +
      cAdministrativo +
      cFinanceiro +
      cLogistica +
      cImpostos +
      cDepreciacao +
      cPerdas +
      cOutros
  );

  const custoTotal = round(cCompra + custoOperacionalTotal);
  const lucroLiquido = round(receitaBrutaTotal - custoTotal);

  const margemPercentual =
    receitaBrutaTotal > 0 ? round((lucroLiquido / receitaBrutaTotal) * 100) : 0;

  const roiPercentual = custoTotal > 0 ? round((lucroLiquido / custoTotal) * 100) : 0;

  const receitaMensalMedia = round(receitaBrutaTotal / 12);
  const custoMensalMedio = round(custoTotal / 12);
  const lucroMensalMedio = round(lucroLiquido / 12);

  const receitaPorCabeca =
    quantidadeCabecas && quantidadeCabecas > 0
      ? round(receitaBrutaTotal / quantidadeCabecas)
      : undefined;

  const custoPorCabeca =
    quantidadeCabecas && quantidadeCabecas > 0
      ? round(custoTotal / quantidadeCabecas)
      : undefined;

  const lucroPorCabeca =
    quantidadeCabecas && quantidadeCabecas > 0
      ? round(lucroLiquido / quantidadeCabecas)
      : undefined;

  const receitaPorLote =
    quantidadeLotes && quantidadeLotes > 0
      ? round(receitaBrutaTotal / quantidadeLotes)
      : undefined;

  const custoPorLote =
    quantidadeLotes && quantidadeLotes > 0
      ? round(custoTotal / quantidadeLotes)
      : undefined;

  const lucroPorLote =
    quantidadeLotes && quantidadeLotes > 0
      ? round(lucroLiquido / quantidadeLotes)
      : undefined;

  let situacao = 'Apuração anual calculada com sucesso.';

  if (lucroLiquido < 0) {
    situacao = 'Fechamento anual com prejuízo.';
    alertas.push('O ano fechou no vermelho. Revise custos e receitas.');
  } else if (lucroLiquido === 0) {
    situacao = 'Fechamento anual em equilíbrio.';
    alertas.push('O ano fechou no zero a zero.');
  } else if (margemPercentual < 10) {
    situacao = 'Fechamento anual com lucro apertado.';
    alertas.push('Há lucro, mas a margem está baixa.');
  } else {
    situacao = 'Fechamento anual lucrativo.';
  }

  if (custoTotal > receitaBrutaTotal) {
    alertas.push('Os custos totais superaram a receita bruta.');
  }

  if (quantidadeCabecas && quantidadeCabecas > 0 && receitaPorCabeca !== undefined) {
    alertas.push(`Receita por cabeça calculada com base em ${quantidadeCabecas} cabeças.`);
  }

  if (quantidadeLotes && quantidadeLotes > 0 && receitaPorLote !== undefined) {
    alertas.push(`Receita por lote calculada com base em ${quantidadeLotes} lotes.`);
  }

  return {
    ano: ano !== undefined ? round(ano) : undefined,

    receitaVendaTotal: receitaVenda,
    receitaOutrasTotal: receitaOutras,
    receitaBrutaTotal,

    custoCompraTotal: cCompra,
    custoSuplementacaoTotal: cSuplementacao,
    custoPastoTotal: cPasto,
    custoMaoObraTotal: cMaoObra,
    custoSanidadeTotal: cSanidade,
    custoAdministrativoTotal: cAdministrativo,
    custoFinanceiroTotal: cFinanceiro,
    custoLogisticaTotal: cLogistica,
    custoImpostosTotal: cImpostos,
    depreciacaoTotal: cDepreciacao,
    perdasTotal: cPerdas,
    outrosCustosTotal: cOutros,

    custoOperacionalTotal,
    custoTotal,

    lucroLiquido,
    margemPercentual,
    roiPercentual,

    receitaMensalMedia,
    custoMensalMedio,
    lucroMensalMedio,

    quantidadeCabecas,
    quantidadeLotes,

    receitaPorCabeca,
    custoPorCabeca,
    lucroPorCabeca,

    receitaPorLote,
    custoPorLote,
    lucroPorLote,

    situacao,
    alertas,
  };
}