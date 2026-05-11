import type {
  FechamentoLoteInput,
  FechamentoLoteOutput,
} from '../types/boi.types';

const ARROBA_KG = 15;

function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function sumOptional(values: Array<number | undefined>): number {
  return values.reduce<number>((acc, value) => acc + (value ?? 0), 0);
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

export function calcularFechamentoLote(
  input: FechamentoLoteInput
): FechamentoLoteOutput {
  const alertas: string[] = [];

  const {
    loteNome,
    quantidadeInicialCabecas,
    quantidadeMortaCabecas = 0,
    pesoInicialMedioKg,
    pesoFinalMedioKg,
    ganhoMedioDiarioKg,
    diasNoSistema,
    precoCompraTotal,
    precoCompraPorCabeca,
    precoVendaArroba,
    freteEntradaTotal,
    freteSaidaTotal,
    comissaoTotal,
    suplementacaoTotal,
    sanidadeTotal,
    diariaTotal,
    jurosTotal,
    outrosCustosTotal,
  } = input;

  if (!isNonNegativeInteger(quantidadeInicialCabecas) || quantidadeInicialCabecas === 0) {
    throw new Error('Quantidade inicial de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoInicialMedioKg)) {
    throw new Error('Peso inicial médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoVendaArroba)) {
    throw new Error('Preço de venda da arroba deve ser maior que zero.');
  }

  if (!isNonNegativeInteger(quantidadeMortaCabecas)) {
    throw new Error('Quantidade morta deve ser um inteiro maior ou igual a zero.');
  }

  if (quantidadeMortaCabecas > quantidadeInicialCabecas) {
    throw new Error('Quantidade morta não pode ser maior que a quantidade inicial.');
  }

  const quantidadeVendidaCabecas = quantidadeInicialCabecas - quantidadeMortaCabecas;

  if (quantidadeVendidaCabecas <= 0) {
    throw new Error('Não há animais vendidos para fechar o lote.');
  }

  const custoCompraInformado =
    (typeof precoCompraTotal === 'number' && Number.isFinite(precoCompraTotal)) ||
    (typeof precoCompraPorCabeca === 'number' && Number.isFinite(precoCompraPorCabeca));

  if (!custoCompraInformado) {
    throw new Error(
      'Informe o preço de compra total ou o preço de compra por cabeça.'
    );
  }

  let pesoFinalCalculado = pesoFinalMedioKg;

  if (!isPositiveNumber(pesoFinalCalculado)) {
    if (isPositiveNumber(ganhoMedioDiarioKg) && isPositiveNumber(diasNoSistema)) {
      pesoFinalCalculado = pesoInicialMedioKg + ganhoMedioDiarioKg * diasNoSistema;
      alertas.push(
        'Peso final calculado com base no ganho médio diário e nos dias no sistema.'
      );
    } else {
      throw new Error(
        'Informe o peso final médio ou ganho médio diário + dias no sistema.'
      );
    }
  }

  const pesoInicialTotalKg = round(quantidadeInicialCabecas * pesoInicialMedioKg);
  const pesoFinalTotalKg = round(quantidadeVendidaCabecas * pesoFinalCalculado);

  const ganhoPorCabecaKg = round(pesoFinalCalculado - pesoInicialMedioKg);
  const ganhoTotalKg = round(pesoFinalTotalKg - pesoInicialTotalKg);
  const ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);

  let custoCompraTotal = 0;

  if (typeof precoCompraTotal === 'number' && Number.isFinite(precoCompraTotal)) {
    custoCompraTotal = precoCompraTotal;
  } else if (
    typeof precoCompraPorCabeca === 'number' &&
    Number.isFinite(precoCompraPorCabeca)
  ) {
    custoCompraTotal = precoCompraPorCabeca * quantidadeInicialCabecas;
  }

  const custoOperacionalTotal = round(
    sumOptional([
      freteEntradaTotal,
      freteSaidaTotal,
      comissaoTotal,
      suplementacaoTotal,
      sanidadeTotal,
      diariaTotal,
      jurosTotal,
      outrosCustosTotal,
    ])
  );

  const custoTotal = round(custoCompraTotal + custoOperacionalTotal);

  const receitaBruta = round((pesoFinalTotalKg / ARROBA_KG) * precoVendaArroba);
  const lucroLiquido = round(receitaBruta - custoTotal);

  const margemPercentual =
    receitaBruta > 0 ? round((lucroLiquido / receitaBruta) * 100) : 0;

  const roiPercentual =
    custoTotal > 0 ? round((lucroLiquido / custoTotal) * 100) : 0;

  const custoPorCabecaComprada = round(custoTotal / quantidadeInicialCabecas);
  const custoPorCabecaVendida = round(custoTotal / quantidadeVendidaCabecas);

  const lucroPorCabecaComprada = round(lucroLiquido / quantidadeInicialCabecas);
  const lucroPorCabecaVendida = round(lucroLiquido / quantidadeVendidaCabecas);

  const custoPorArroba = round(custoTotal / (pesoFinalTotalKg / ARROBA_KG));
  const lucroPorArroba = round(lucroLiquido / (pesoFinalTotalKg / ARROBA_KG));

  const precoEquilibrioArroba = custoPorArroba;

  let situacao = 'Lote fechado com sucesso.';

  if (lucroLiquido < 0) {
    situacao = 'Fechamento com prejuízo.';
    alertas.push('O lote fechou no vermelho.');
  } else if (lucroLiquido === 0) {
    situacao = 'Fechamento em equilíbrio.';
    alertas.push('O lote empatou no fechamento.');
  } else {
    situacao = 'Fechamento lucrativo.';
  }

  if (quantidadeMortaCabecas > 0) {
    alertas.push(`Mortalidade no lote: ${quantidadeMortaCabecas} cabeça(s).`);
  }

  if (pesoFinalCalculado < pesoInicialMedioKg) {
    alertas.push('Peso final menor que o peso inicial.');
  }

  const gmdKgDia =
    isPositiveNumber(diasNoSistema) ? round(ganhoPorCabecaKg / diasNoSistema) : undefined;

  return {
    loteNome,

    quantidadeInicialCabecas,
    quantidadeVendidaCabecas,
    quantidadeMortaCabecas,

    pesoInicialMedioKg: round(pesoInicialMedioKg),
    pesoFinalMedioKg: round(pesoFinalCalculado),

    pesoInicialTotalKg,
    pesoFinalTotalKg,

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,

    precoCompraTotal: round(custoCompraTotal),
    precoCompraPorCabeca: round(custoCompraTotal / quantidadeInicialCabecas),
    precoCompraPorArroba: round(
      (custoCompraTotal / quantidadeInicialCabecas) / (pesoInicialMedioKg / ARROBA_KG)
    ),

    precoVendaArroba: round(precoVendaArroba),

    freteEntradaTotal: round(freteEntradaTotal ?? 0),
    freteSaidaTotal: round(freteSaidaTotal ?? 0),
    comissaoTotal: round(comissaoTotal ?? 0),
    suplementacaoTotal: round(suplementacaoTotal ?? 0),
    sanidadeTotal: round(sanidadeTotal ?? 0),
    diariaTotal: round(diariaTotal ?? 0),
    jurosTotal: round(jurosTotal ?? 0),
    outrosCustosTotal: round(outrosCustosTotal ?? 0),

    custoOperacionalTotal,
    custoTotal,

    receitaBruta,
    lucroLiquido,

    margemPercentual,
    roiPercentual,

    custoPorCabecaComprada,
    custoPorCabecaVendida,
    lucroPorCabecaComprada,
    lucroPorCabecaVendida,

    custoPorArroba,
    lucroPorArroba,

    precoEquilibrioArroba,

    diasNoSistema: isPositiveNumber(diasNoSistema) ? round(diasNoSistema) : undefined,
    gmdKgDia,

    situacao,
    alertas,
  };
}