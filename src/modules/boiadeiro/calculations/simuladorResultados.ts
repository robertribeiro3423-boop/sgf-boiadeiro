import type {
  SimuladorResultadosInput,
  SimuladorResultadosOutput,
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

export function calcularSimuladorResultados(
  input: SimuladorResultadosInput
): SimuladorResultadosOutput {
  const alertas: string[] = [];

  const {
    quantidadeCabecas,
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
    outrosCustosTotais,
    mortalidadeCabecas = 0,
  } = input;

  // Validações básicas
  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoInicialMedioKg)) {
    throw new Error('Peso inicial médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoVendaArroba)) {
    throw new Error('Preço de venda da arroba deve ser maior que zero.');
  }

  if (!isNonNegativeInteger(mortalidadeCabecas)) {
    throw new Error('Mortalidade deve ser um número inteiro maior ou igual a zero.');
  }

  if (mortalidadeCabecas > quantidadeCabecas) {
    throw new Error('Mortalidade não pode ser maior que a quantidade comprada.');
  }

  const custoCompraInformado =
    (typeof precoCompraTotal === 'number' && Number.isFinite(precoCompraTotal)) ||
    (typeof precoCompraPorCabeca === 'number' && Number.isFinite(precoCompraPorCabeca));

  if (!custoCompraInformado) {
    throw new Error(
      'Informe o preço de compra total ou o preço de compra por cabeça.'
    );
  }

  // Peso final: se não vier pronto, calcula com ganho médio diário x dias
  let pesoFinalCalculado = pesoFinalMedioKg;

  if (!isPositiveNumber(pesoFinalCalculado)) {
    if (isPositiveNumber(ganhoMedioDiarioKg) && isPositiveNumber(diasNoSistema)) {
      pesoFinalCalculado = pesoInicialMedioKg + ganhoMedioDiarioKg * diasNoSistema;
      alertas.push(
        'Peso final calculado com base no ganho médio diário e nos dias no sistema.'
      );
    } else {
      throw new Error(
        'Informe o peso final médio ou então ganho médio diário + dias no sistema.'
      );
    }
  }

  const animaisComprados = quantidadeCabecas;
  const animaisVendidos = quantidadeCabecas - mortalidadeCabecas;
  const animaisMortos = mortalidadeCabecas;

  if (animaisVendidos <= 0) {
    throw new Error('Não há animais vendidos para calcular o resultado.');
  }

  const pesoInicialTotalKg = round(animaisComprados * pesoInicialMedioKg);
  const pesoFinalTotalKg = round(animaisVendidos * pesoFinalCalculado);

  const ganhoPorCabecaKg = round(pesoFinalCalculado - pesoInicialMedioKg);
  const ganhoTotalKg = round(pesoFinalTotalKg - pesoInicialTotalKg);
  const ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);

  const arrobasVendidas = round(pesoFinalTotalKg / ARROBA_KG);

  // Custo de compra total
  let custoCompraTotal = 0;

  if (typeof precoCompraTotal === 'number' && Number.isFinite(precoCompraTotal)) {
    custoCompraTotal = precoCompraTotal;
  } else if (
    typeof precoCompraPorCabeca === 'number' &&
    Number.isFinite(precoCompraPorCabeca)
  ) {
    custoCompraTotal = precoCompraPorCabeca * quantidadeCabecas;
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
      outrosCustosTotais,
    ])
  );

  const custoTotal = round(custoCompraTotal + custoOperacionalTotal);
  const receitaBruta = round(arrobasVendidas * precoVendaArroba);
  const lucroLiquido = round(receitaBruta - custoTotal);

  const margemPercentual =
    receitaBruta > 0 ? round((lucroLiquido / receitaBruta) * 100) : 0;

  const roiPercentual =
    custoTotal > 0 ? round((lucroLiquido / custoTotal) * 100) : 0;

  const custoPorCabecaComprada = round(custoTotal / animaisComprados);
  const custoPorCabecaVendida = round(custoTotal / animaisVendidos);
  const custoPorArroba = round(custoTotal / arrobasVendidas);

  const lucroPorCabecaComprada = round(lucroLiquido / animaisComprados);
  const lucroPorCabecaVendida = round(lucroLiquido / animaisVendidos);
  const lucroPorArroba = round(lucroLiquido / arrobasVendidas);

  const pontoEquilibrioPrecoArroba = custoPorArroba;

  let custoMedioDiarioPorCabeca: number | undefined;
  let custoMedioDiarioLote: number | undefined;
  let gmdKgDia: number | undefined;

  if (isPositiveNumber(diasNoSistema)) {
    custoMedioDiarioPorCabeca = round(custoTotal / (animaisComprados * diasNoSistema));
    custoMedioDiarioLote = round(custoTotal / diasNoSistema);

    if (isPositiveNumber(ganhoMedioDiarioKg)) {
      gmdKgDia = round(ganhoMedioDiarioKg);
    } else {
      gmdKgDia = round(ganhoTotalKg / diasNoSistema);
    }
  }

  // Alertas úteis
  if (pesoFinalCalculado < pesoInicialMedioKg) {
    alertas.push('Peso final está menor que o peso inicial. Confira o cenário.');
  }

  if (mortalidadeCabecas > 0) {
    alertas.push(`O lote tem mortalidade de ${mortalidadeCabecas} cabeça(s).`);
  }

  if (lucroLiquido < 0) {
    alertas.push('Operação com prejuízo no cenário atual.');
  } else {
    alertas.push('Operação com lucro no cenário atual.');
  }

  if (
    typeof precoCompraTotal === 'number' &&
    typeof precoCompraPorCabeca === 'number'
  ) {
    const compraCalculadaPorCabeca = precoCompraPorCabeca * quantidadeCabecas;
    const diferenca = Math.abs(compraCalculadaPorCabeca - precoCompraTotal);

    if (diferenca > 0.01) {
      alertas.push(
        'Preço de compra total e preço por cabeça informados não batem exatamente.'
      );
    }
  }

  return {
    animaisComprados,
    animaisVendidos,
    animaisMortos,

    pesoInicialMedioKg: round(pesoInicialMedioKg),
    pesoFinalMedioKg: round(pesoFinalCalculado),

    pesoInicialTotalKg,
    pesoFinalTotalKg,

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,

    arrobasVendidas,

    custoCompraTotal: round(custoCompraTotal),
    custoOperacionalTotal,
    custoTotal,

    receitaBruta,
    lucroLiquido,

    margemPercentual,
    roiPercentual,

    custoPorCabecaComprada,
    custoPorCabecaVendida,
    custoPorArroba,

    lucroPorCabecaComprada,
    lucroPorCabecaVendida,
    lucroPorArroba,

    custoMedioDiarioPorCabeca,
    custoMedioDiarioLote,
    gmdKgDia,

    pontoEquilibrioPrecoArroba,

    alertas,
  };
}