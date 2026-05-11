import type { FunruralInput, FunruralOutput } from '../types/boi.types';

const KG_POR_ARROBA = 15;
const FUNRURAL_PADRAO_PERCENTUAL = 1.5;

function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function resolverPesoFinal(input: FunruralInput, alertas: string[]): number {
  if (isPositiveNumber(input.pesoFinalMedioKg)) {
    return round(input.pesoFinalMedioKg);
  }

  if (isPositiveNumber(input.ganhoMedioDiarioKg) && isPositiveNumber(input.diasNoSistema)) {
    const pesoFinal = input.pesoInicialMedioKg + input.ganhoMedioDiarioKg * input.diasNoSistema;
    alertas.push('Peso final calculado com base no ganho médio diário e nos dias no sistema.');
    return round(pesoFinal);
  }

  throw new Error('Informe o peso final médio ou o ganho médio diário + dias no sistema.');
}

export function calcularFunrural(input: FunruralInput): FunruralOutput {
  const alertas: string[] = [];

  if (!Number.isInteger(input.quantidadeCabecas) || input.quantidadeCabecas <= 0) {
    throw new Error('Quantidade de cabeças deve ser um número inteiro maior que zero.');
  }

  if (!isPositiveNumber(input.pesoInicialMedioKg)) {
    throw new Error('Peso inicial médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(input.precoVendaArroba)) {
    throw new Error('Preço da arroba deve ser maior que zero.');
  }

  const aplicarFunrural = input.aplicarFunrural ?? true;

  const quantidadeCabecas = input.quantidadeCabecas;
  const pesoInicialMedioKg = round(input.pesoInicialMedioKg);
  const pesoFinalMedioKg = resolverPesoFinal(input, alertas);

  const pesoInicialTotalKg = round(quantidadeCabecas * pesoInicialMedioKg);
  const pesoFinalTotalKg = round(quantidadeCabecas * pesoFinalMedioKg);

  const ganhoPorCabecaKg = round(pesoFinalMedioKg - pesoInicialMedioKg);
  const ganhoTotalKg = round(pesoFinalTotalKg - pesoInicialTotalKg);

  const arrobasVendidas = round(pesoFinalTotalKg / KG_POR_ARROBA);
  const receitaBruta = round(arrobasVendidas * input.precoVendaArroba);

  const percentualFunrural = FUNRURAL_PADRAO_PERCENTUAL;

  const funruralTotal = aplicarFunrural
    ? round(receitaBruta * (percentualFunrural / 100))
    : 0;

  if (!aplicarFunrural) {
    alertas.push('Funrural não aplicado, conforme opção selecionada.');
  }

  const receitaLiquida = round(receitaBruta - funruralTotal);

  const funruralPorCabeca = quantidadeCabecas > 0 ? round(funruralTotal / quantidadeCabecas) : 0;
  const funruralPorArroba = arrobasVendidas > 0 ? round(funruralTotal / arrobasVendidas) : 0;
  const impactoPercentual = receitaBruta > 0 ? round((funruralTotal / receitaBruta) * 100) : 0;

  return {
    quantidadeCabecas,
    pesoInicialMedioKg,
    pesoFinalMedioKg,
    pesoInicialTotalKg,
    pesoFinalTotalKg,
    ganhoPorCabecaKg,
    ganhoTotalKg,
    arrobasVendidas,
    precoVendaArroba: round(input.precoVendaArroba),
    receitaBruta,
    aplicarFunrural,
    percentualFunrural,
    funruralTotal,
    receitaLiquida,
    funruralPorCabeca,
    funruralPorArroba,
    impactoPercentual,
    gmdKgDia: isPositiveNumber(input.ganhoMedioDiarioKg) ? round(input.ganhoMedioDiarioKg) : undefined,
    diasNoSistema: isPositiveNumber(input.diasNoSistema) ? round(input.diasNoSistema) : undefined,
    alertas,
  };
}