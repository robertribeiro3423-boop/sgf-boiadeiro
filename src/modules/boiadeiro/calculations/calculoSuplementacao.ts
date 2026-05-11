import type {
  CalculoSuplementacaoInput,
  CalculoSuplementacaoOutput,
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

export function calcularSuplementacao(
  input: CalculoSuplementacaoInput
): CalculoSuplementacaoOutput {
  const alertas: string[] = [];

  const {
    quantidadeCabecas,
    pesoMedioKg,
    tipoSuplemento,
    consumoKgPorCabecaDia,
    consumoPercentualPesoVivo,
    precoKgSuplemento,
    diasSuplementacao,
    pesoFinalMedioKg,
    ganhoMedioDiarioKg,
  } = input;

  // Validações
  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoMedioKg)) {
    throw new Error('Peso médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoKgSuplemento)) {
    throw new Error('Preço do suplemento por kg deve ser maior que zero.');
  }

  if (!isPositiveNumber(diasSuplementacao)) {
    throw new Error('Dias de suplementação deve ser maior que zero.');
  }

  // Consumo diário por cabeça
  let consumoCalculadoKgDia = consumoKgPorCabecaDia;

  if (!isPositiveNumber(consumoCalculadoKgDia)) {
    if (isPositiveNumber(consumoPercentualPesoVivo)) {
      consumoCalculadoKgDia = round((pesoMedioKg * consumoPercentualPesoVivo) / 100);
      alertas.push('Consumo calculado com base no percentual do peso vivo.');
    } else {
      throw new Error(
        'Informe o consumo por cabeça/dia em kg ou o percentual do peso vivo.'
      );
    }
  }

  // Peso final
  let pesoFinalCalculado = pesoFinalMedioKg;

  if (!isPositiveNumber(pesoFinalCalculado)) {
    if (isPositiveNumber(ganhoMedioDiarioKg)) {
      pesoFinalCalculado = pesoMedioKg + ganhoMedioDiarioKg * diasSuplementacao;
      alertas.push('Peso final calculado com base no ganho médio diário e nos dias.');
    } else {
      throw new Error('Informe o peso final médio ou o ganho médio diário.');
    }
  }

  // Consumo total
  const consumoTotalKg = round(
    consumoCalculadoKgDia * quantidadeCabecas * diasSuplementacao
  );

  // Custos
  const custoTotal = round(consumoTotalKg * precoKgSuplemento);
  const custoDiarioPorCabeca = round(consumoCalculadoKgDia * precoKgSuplemento);
  const custoDiarioLote = round(custoDiarioPorCabeca * quantidadeCabecas);
  const custoPorCabeca = round(custoTotal / quantidadeCabecas);

  // Ganhos
  const ganhoPorCabecaKg = round(pesoFinalCalculado - pesoMedioKg);
  const ganhoTotalKg = round(ganhoPorCabecaKg * quantidadeCabecas);
  const ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);

  const custoPorKgGanho = ganhoTotalKg > 0 ? round(custoTotal / ganhoTotalKg) : 0;
  const custoPorArrobaProduzida =
    ganhoTotalArrobas > 0 ? round(custoTotal / ganhoTotalArrobas) : 0;

  // Alertas
  if (ganhoPorCabecaKg <= 0) {
    alertas.push('O peso final está menor ou igual ao peso inicial.');
  }

  if (consumoCalculadoKgDia > pesoMedioKg * 0.05) {
    alertas.push('Consumo acima de 5% do peso vivo. Confira se o valor está correto.');
  }

  if (tipoSuplemento && tipoSuplemento.trim() !== '') {
    alertas.push(`Suplemento informado: ${tipoSuplemento}.`);
  }

  return {
    quantidadeCabecas,
    pesoMedioKg: round(pesoMedioKg),
    pesoFinalMedioKg: round(pesoFinalCalculado),

    tipoSuplemento,
    consumoPercentualPesoVivo: isPositiveNumber(consumoPercentualPesoVivo)
      ? round(consumoPercentualPesoVivo)
      : undefined,

    consumoKgPorCabecaDia: round(consumoCalculadoKgDia),
    consumoTotalKg,

    precoKgSuplemento: round(precoKgSuplemento),
    diasSuplementacao: round(diasSuplementacao),

    custoDiarioPorCabeca,
    custoDiarioLote,
    custoTotal,
    custoPorCabeca,

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,

    custoPorKgGanho,
    custoPorArrobaProduzida,

    alertas,
  };
}