import type {
  TaxaLotacaoInput,
  TaxaLotacaoOutput,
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

export function calcularTaxaLotacao(
  input: TaxaLotacaoInput
): TaxaLotacaoOutput {
  const alertas: string[] = [];

  const {
    areaHectares,
    quantidadeCabecas,
    pesoMedioKg,
    pesoReferenciaUA = 450,
    capacidadeIdealUAPorHa,
  } = input;

  if (!isPositiveNumber(areaHectares)) {
    throw new Error('Área em hectares deve ser maior que zero.');
  }

  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoMedioKg)) {
    throw new Error('Peso médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(pesoReferenciaUA)) {
    throw new Error('Peso de referência da UA deve ser maior que zero.');
  }

  const pesoTotalKg = round(quantidadeCabecas * pesoMedioKg);

  const uaPorCabeca = round(pesoMedioKg / pesoReferenciaUA);
  const uaTotal = round(uaPorCabeca * quantidadeCabecas);
  const uaPorHa = round(uaTotal / areaHectares);

  const cabeçasPorHa = round(quantidadeCabecas / areaHectares);
  const kgPVPorHa = round(pesoTotalKg / areaHectares);

  let situacao = 'Taxa de lotação calculada com sucesso.';
  let ocupacaoPercentual: number | undefined;

  if (isPositiveNumber(capacidadeIdealUAPorHa)) {
    ocupacaoPercentual = round((uaPorHa / capacidadeIdealUAPorHa) * 100);

    if (ocupacaoPercentual < 80) {
      situacao = 'Área abaixo da capacidade ideal.';
      alertas.push('A lotação está baixa em relação à capacidade informada.');
    } else if (ocupacaoPercentual <= 110) {
      situacao = 'Área dentro da faixa ideal.';
      alertas.push('A lotação está próxima ou dentro da capacidade ideal.');
    } else {
      situacao = 'Área acima da capacidade ideal.';
      alertas.push('A lotação está alta. Confira se a área suporta esse nível.');
    }
  } else {
    if (uaPorHa < 1) {
      situacao = 'Lotação leve.';
    } else if (uaPorHa <= 2) {
      situacao = 'Lotação moderada.';
    } else {
      situacao = 'Lotação alta.';
      alertas.push('Lotação alta. Sem referência ideal informada, revise o manejo.');
    }
  }

  if (cabeçasPorHa > 0) {
    alertas.push(`Cabeças por hectare: ${round(cabeçasPorHa)}.`);
  }

  return {
    areaHectares: round(areaHectares),
    quantidadeCabecas,
    pesoMedioKg: round(pesoMedioKg),

    pesoTotalKg,

    pesoReferenciaUA: round(pesoReferenciaUA),

    uaPorCabeca,
    uaTotal,
    uaPorHa,

    cabeçasPorHa,
    kgPVPorHa,

    capacidadeIdealUAPorHa: isPositiveNumber(capacidadeIdealUAPorHa)
      ? round(capacidadeIdealUAPorHa)
      : undefined,
    ocupacaoPercentual,

    situacao,
    alertas,
  };
}