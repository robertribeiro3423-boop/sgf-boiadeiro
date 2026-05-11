import type {
  CalculoDiariaInput,
  CalculoDiariaOutput,
} from '../types/boi.types';

const ARROBA_KG = 15;

function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function sumOptional(values: Array<number | undefined>): number {
  let total = 0;
  for (const value of values) {
    total += value ?? 0;
  }
  return total;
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

export function calcularDiaria(
  input: CalculoDiariaInput
): CalculoDiariaOutput {
  const alertas: string[] = [];

  const {
    quantidadeCabecas,
    diasNoSistema,
    custoPastoMensal,
    custoMaoObraMensal,
    custoSanidadeMensal,
    custoAdministrativoMensal,
    custoFinanceiroMensal,
    outrosCustosMensais,
    custoDiarioAdicionalPorCabeca,
    pesoInicialMedioKg,
    pesoFinalMedioKg,
    ganhoMedioDiarioKg,
  } = input;

  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(diasNoSistema)) {
    throw new Error('Dias no sistema deve ser maior que zero.');
  }

  const custoMensalTotal = round(
    sumOptional([
      custoPastoMensal,
      custoMaoObraMensal,
      custoSanidadeMensal,
      custoAdministrativoMensal,
      custoFinanceiroMensal,
      outrosCustosMensais,
    ])
  );

  const custoMensalRateadoTotal = round((custoMensalTotal / 30) * diasNoSistema);

  const custoDiarioBaseLote = round(custoMensalTotal / 30);
  const custoDiarioBasePorCabeca = round(custoDiarioBaseLote / quantidadeCabecas);

  const custoDiarioAdicionalPorCabecaCalculado = round(
    custoDiarioAdicionalPorCabeca ?? 0
  );
  const custoDiarioAdicionalLote = round(
    custoDiarioAdicionalPorCabecaCalculado * quantidadeCabecas
  );

  const custoDiarioTotalLote = round(
    custoDiarioBaseLote + custoDiarioAdicionalLote
  );
  const custoDiarioTotalPorCabeca = round(
    custoDiarioTotalLote / quantidadeCabecas
  );

  const custoTotalPeriodo = round(custoDiarioTotalLote * diasNoSistema);
  const custoPorCabecaPeriodo = round(custoTotalPeriodo / quantidadeCabecas);

  let ganhoPorCabecaKg: number | undefined;
  let ganhoTotalKg: number | undefined;
  let ganhoTotalArrobas: number | undefined;
  let gmdKgDia: number | undefined;

  if (isPositiveNumber(pesoInicialMedioKg) && isPositiveNumber(pesoFinalMedioKg)) {
    ganhoPorCabecaKg = round(pesoFinalMedioKg - pesoInicialMedioKg);
    if (ganhoPorCabecaKg > 0) {
      ganhoTotalKg = round(ganhoPorCabecaKg * quantidadeCabecas);
      ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);
      gmdKgDia = round(ganhoPorCabecaKg / diasNoSistema);
    }
  } else if (isPositiveNumber(ganhoMedioDiarioKg)) {
    ganhoPorCabecaKg = round(ganhoMedioDiarioKg * diasNoSistema);
    ganhoTotalKg = round(ganhoPorCabecaKg * quantidadeCabecas);
    ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);
    gmdKgDia = round(ganhoMedioDiarioKg);
    alertas.push(
      'Peso inicial/final não informados. Ganho calculado com base no ganho médio diário.'
    );
  }

  let custoPorKgGanho: number | undefined;
  let custoPorArrobaProduzida: number | undefined;

  if (isPositiveNumber(ganhoTotalKg) && ganhoTotalKg > 0) {
    custoPorKgGanho = round(custoTotalPeriodo / ganhoTotalKg);
  }

  if (isPositiveNumber(ganhoTotalArrobas) && ganhoTotalArrobas > 0) {
    custoPorArrobaProduzida = round(custoTotalPeriodo / ganhoTotalArrobas);
  }

  let situacao = 'Diária calculada com sucesso.';

  if (custoDiarioTotalPorCabeca < 2) {
    situacao = 'Custo diário baixo.';
  } else if (custoDiarioTotalPorCabeca <= 8) {
    situacao = 'Custo diário moderado.';
  } else {
    situacao = 'Custo diário alto.';
    alertas.push('Custo diário elevado. Revise seus custos mensais e adicionais.');
  }

  if (
    isPositiveNumber(pesoInicialMedioKg) &&
    isPositiveNumber(pesoFinalMedioKg) &&
    pesoFinalMedioKg < pesoInicialMedioKg
  ) {
    alertas.push('Peso final menor que o inicial. Confira os dados.');
  }

  if (!isPositiveNumber(pesoInicialMedioKg) || !isPositiveNumber(pesoFinalMedioKg)) {
    alertas.push('Peso inicial e final não informados; parte do resultado foi estimada.');
  }

  return {
    quantidadeCabecas,
    diasNoSistema,

    custoPastoMensal: round(custoPastoMensal ?? 0),
    custoMaoObraMensal: round(custoMaoObraMensal ?? 0),
    custoSanidadeMensal: round(custoSanidadeMensal ?? 0),
    custoAdministrativoMensal: round(custoAdministrativoMensal ?? 0),
    custoFinanceiroMensal: round(custoFinanceiroMensal ?? 0),
    outrosCustosMensais: round(outrosCustosMensais ?? 0),

    custoMensalTotal,
    custoMensalRateadoTotal,

    custoDiarioAdicionalPorCabeca: custoDiarioAdicionalPorCabecaCalculado,
    custoDiarioAdicionalLote,

    custoDiarioBaseLote,
    custoDiarioBasePorCabeca,

    custoDiarioTotalLote,
    custoDiarioTotalPorCabeca,

    custoTotalPeriodo,
    custoPorCabecaPeriodo,

    pesoInicialMedioKg: isPositiveNumber(pesoInicialMedioKg)
      ? round(pesoInicialMedioKg)
      : undefined,
    pesoFinalMedioKg: isPositiveNumber(pesoFinalMedioKg)
      ? round(pesoFinalMedioKg)
      : undefined,

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,
    gmdKgDia,

    custoPorKgGanho,
    custoPorArrobaProduzida,

    situacao,
    alertas,
  };
}