import type {
  SimuladorCompraInput,
  SimuladorCompraOutput,
  SimuladorCompraOfertaInput,
  SimuladorCompraOfertaOutput,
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

function calcularOferta(
  oferta: SimuladorCompraOfertaInput,
  indice: number
): SimuladorCompraOfertaOutput {
  const alertas: string[] = [];

  const {
    nomeOferta,
    fornecedor,
    quantidadeCabecas,
    pesoCompraMedioKg,
    pesoFinalMedioKg,
    ganhoMedioDiarioKg,
    diasNoSistema,
    precoCompraPorCabeca,
    precoVendaArroba,
    freteTotal,
    comissaoTotal,
    suplementacaoTotal,
    sanidadeTotal,
    diariaTotal,
    jurosTotal,
    outrosCustosTotal,
    mortalidadeCabecas = 0,
  } = oferta;

  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error(`Oferta ${indice}: quantidade de cabeças deve ser maior que zero.`);
  }

  if (!isPositiveNumber(pesoCompraMedioKg)) {
    throw new Error(`Oferta ${indice}: peso de compra médio deve ser maior que zero.`);
  }

  if (!isPositiveNumber(precoCompraPorCabeca)) {
    throw new Error(`Oferta ${indice}: preço de compra por cabeça deve ser maior que zero.`);
  }

  if (!isPositiveNumber(precoVendaArroba)) {
    throw new Error(`Oferta ${indice}: preço de venda da arroba deve ser maior que zero.`);
  }

  if (!isNonNegativeInteger(mortalidadeCabecas)) {
    throw new Error(`Oferta ${indice}: mortalidade deve ser um inteiro maior ou igual a zero.`);
  }

  if (mortalidadeCabecas > quantidadeCabecas) {
    throw new Error(
      `Oferta ${indice}: mortalidade não pode ser maior que a quantidade de cabeças.`
    );
  }

  let pesoFinalCalculado = pesoFinalMedioKg;

  if (!isPositiveNumber(pesoFinalCalculado)) {
    if (isPositiveNumber(ganhoMedioDiarioKg) && isPositiveNumber(diasNoSistema)) {
      pesoFinalCalculado = pesoCompraMedioKg + ganhoMedioDiarioKg * diasNoSistema;
      alertas.push(
        'Peso final calculado com base no ganho médio diário e nos dias no sistema.'
      );
    } else {
      throw new Error(
        `Oferta ${indice}: informe o peso final médio ou ganho médio diário + dias no sistema.`
      );
    }
  }

  const nomeFinal = nomeOferta?.trim() || `Oferta ${indice}`;

  const animaisVendidos = quantidadeCabecas - mortalidadeCabecas;
  const animaisMortos = mortalidadeCabecas;

  if (animaisVendidos <= 0) {
    throw new Error(`Oferta ${indice}: não há animais vendidos para calcular o resultado.`);
  }

  const pesoCompraTotalKg = round(quantidadeCabecas * pesoCompraMedioKg);
  const pesoFinalTotalKg = round(animaisVendidos * pesoFinalCalculado);

  const ganhoPorCabecaKg = round(pesoFinalCalculado - pesoCompraMedioKg);
  const ganhoTotalKg = round(pesoFinalTotalKg - pesoCompraTotalKg);
  const ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);

  const arrobasVendidas = round(pesoFinalTotalKg / ARROBA_KG);

  const precoCompraTotal = round(precoCompraPorCabeca * quantidadeCabecas);
  const precoCompraPorArroba = round(precoCompraPorCabeca / (pesoCompraMedioKg / ARROBA_KG));

  const custoOperacionalTotal = round(
    sumOptional([
      freteTotal,
      comissaoTotal,
      suplementacaoTotal,
      sanidadeTotal,
      diariaTotal,
      jurosTotal,
      outrosCustosTotal,
    ])
  );

  const custoTotal = round(precoCompraTotal + custoOperacionalTotal);

  const receitaBruta = round(arrobasVendidas * precoVendaArroba);
  const lucroLiquido = round(receitaBruta - custoTotal);

  const margemPercentual =
    receitaBruta > 0 ? round((lucroLiquido / receitaBruta) * 100) : 0;

  const roiPercentual =
    custoTotal > 0 ? round((lucroLiquido / custoTotal) * 100) : 0;

  const custoPorCabecaComprada = round(custoTotal / quantidadeCabecas);
  const custoPorCabecaVendida = round(custoTotal / animaisVendidos);

  const lucroPorCabecaComprada = round(lucroLiquido / quantidadeCabecas);
  const lucroPorCabecaVendida = round(lucroLiquido / animaisVendidos);

  const custoPorArroba = round(custoTotal / arrobasVendidas);
  const lucroPorArroba = round(lucroLiquido / arrobasVendidas);

  const pontoEquilibrioArroba = custoPorArroba;

  let situacao = 'Oferta calculada com sucesso.';

  if (lucroLiquido < 0) {
    situacao = 'Oferta com prejuízo.';
    alertas.push('Essa oferta está negativa no cenário atual.');
  } else if (lucroLiquido === 0) {
    situacao = 'Oferta empatada.';
    alertas.push('Essa oferta empata no cenário atual.');
  } else {
    situacao = 'Oferta lucrativa.';
  }

  if (pesoFinalCalculado < pesoCompraMedioKg) {
    alertas.push('Peso final menor que o peso de compra.');
  }

  if (mortalidadeCabecas > 0) {
    alertas.push(`Mortalidade informada: ${mortalidadeCabecas} cabeça(s).`);
  }

  return {
    indice,
    nomeOferta: nomeFinal,
    fornecedor,

    quantidadeCabecas,
    animaisVendidos,
    animaisMortos,

    pesoCompraMedioKg: round(pesoCompraMedioKg),
    pesoFinalMedioKg: round(pesoFinalCalculado),

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,

    arrobasVendidas,

    precoCompraPorCabeca: round(precoCompraPorCabeca),
    precoCompraTotal,
    precoCompraPorArroba,

    precoVendaArroba: round(precoVendaArroba),

    freteTotal: round(freteTotal ?? 0),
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

    pontoEquilibrioArroba,

    situacao,
    alertas,
  };
}

export function calcularSimuladorCompra(
  input: SimuladorCompraInput
): SimuladorCompraOutput {
  if (!input.ofertas || input.ofertas.length === 0) {
    throw new Error('Informe pelo menos uma oferta para comparar.');
  }

  const ofertasProcessadas = input.ofertas.map((oferta, index) =>
    calcularOferta(oferta, index + 1)
  );

  const ranking = [...ofertasProcessadas]
    .sort(
      (a, b) =>
        b.lucroLiquido - a.lucroLiquido ||
        b.margemPercentual - a.margemPercentual ||
        a.custoPorArroba - b.custoPorArroba
    )
    .map((oferta, index) => ({
      ...oferta,
      posicaoRanking: index + 1,
    }));

  return {
    ofertas: ofertasProcessadas,
    ranking,
    melhorOferta: ranking[0],
  };
}