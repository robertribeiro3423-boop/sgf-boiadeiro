import type {
  CustoProducaoInput,
  CustoProducaoOutput,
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

export function calcularCustoProducao(
  input: CustoProducaoInput
): CustoProducaoOutput {
  const alertas: string[] = [];

  const {
    quantidadeCabecas,
    diasNoSistema,
    pesoInicialMedioKg,
    pesoFinalMedioKg,
    ganhoMedioDiarioKg,
    custoPastoTotal,
    custoRacaoTotal,
    custoSuplementoTotal,
    custoSanidadeTotal,
    custoMaoObraTotal,
    custoLogisticaTotal,
    custoAdministrativoTotal,
    custoFinanceiroTotal,
    custoImpostosTotal,
    depreciacaoTotal,
    outrosCustosTotal,
  } = input;

  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoInicialMedioKg)) {
    throw new Error('Peso inicial médio deve ser maior que zero.');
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
        'Informe o peso final médio ou então ganho médio diário + dias no sistema.'
      );
    }
  }

  const ganhoPorCabecaKg = round(pesoFinalCalculado - pesoInicialMedioKg);
  const ganhoTotalKg = round(ganhoPorCabecaKg * quantidadeCabecas);
  const ganhoTotalArrobas = round(ganhoTotalKg / ARROBA_KG);

  const custoPasto = round(custoPastoTotal ?? 0);
  const custoRacao = round(custoRacaoTotal ?? 0);
  const custoSuplemento = round(custoSuplementoTotal ?? 0);
  const custoSanidade = round(custoSanidadeTotal ?? 0);
  const custoMaoObra = round(custoMaoObraTotal ?? 0);
  const custoLogistica = round(custoLogisticaTotal ?? 0);
  const custoAdministrativo = round(custoAdministrativoTotal ?? 0);
  const custoFinanceiro = round(custoFinanceiroTotal ?? 0);
  const custoImpostos = round(custoImpostosTotal ?? 0);
  const custoDepreciacao = round(depreciacaoTotal ?? 0);
  const custoOutros = round(outrosCustosTotal ?? 0);

  // Variáveis x fixos
  const custoVariavelTotal = round(
    sumOptional([
      custoPasto,
      custoRacao,
      custoSuplemento,
      custoSanidade,
      custoLogistica,
      custoOutros,
    ])
  );

  const custoFixoTotal = round(
    sumOptional([
      custoMaoObra,
      custoAdministrativo,
      custoFinanceiro,
      custoImpostos,
      custoDepreciacao,
    ])
  );

  const custoTotal = round(custoVariavelTotal + custoFixoTotal);
  const custoPorCabeca = round(custoTotal / quantidadeCabecas);

  const custoPorCabecaDia =
    isPositiveNumber(diasNoSistema) ? round(custoTotal / (quantidadeCabecas * diasNoSistema)) : undefined;

  const custoPorKgGanho = ganhoTotalKg > 0 ? round(custoTotal / ganhoTotalKg) : 0;
  const custoPorArrobaProduzida =
    ganhoTotalArrobas > 0 ? round(custoTotal / ganhoTotalArrobas) : 0;

  const participacaoFixoPercentual =
    custoTotal > 0 ? round((custoFixoTotal / custoTotal) * 100) : 0;

  const participacaoVariavelPercentual =
    custoTotal > 0 ? round((custoVariavelTotal / custoTotal) * 100) : 0;

  let situacao = 'Custo de produção calculado com sucesso.';

  if (ganhoPorCabecaKg <= 0) {
    situacao = 'Sem ganho de peso para diluir o custo.';
    alertas.push('Peso final menor ou igual ao peso inicial.');
  } else if (custoPorArrobaProduzida <= 100) {
    situacao = 'Custo de produção competitivo.';
  } else if (custoPorArrobaProduzida <= 170) {
    situacao = 'Custo de produção moderado.';
  } else {
    situacao = 'Custo de produção alto.';
    alertas.push('O custo por arroba produzida está elevado.');
  }

  if (!isPositiveNumber(diasNoSistema)) {
    alertas.push('Dias no sistema não informados; custo por cabeça/dia não foi calculado.');
  }

  return {
    quantidadeCabecas,
    diasNoSistema: isPositiveNumber(diasNoSistema) ? round(diasNoSistema) : undefined,

    pesoInicialMedioKg: round(pesoInicialMedioKg),
    pesoFinalMedioKg: round(pesoFinalCalculado),

    ganhoPorCabecaKg,
    ganhoTotalKg,
    ganhoTotalArrobas,

    custoPastoTotal: custoPasto,
    custoRacaoTotal: custoRacao,
    custoSuplementoTotal: custoSuplemento,
    custoSanidadeTotal: custoSanidade,
    custoMaoObraTotal: custoMaoObra,
    custoLogisticaTotal: custoLogistica,
    custoAdministrativoTotal: custoAdministrativo,
    custoFinanceiroTotal: custoFinanceiro,
    custoImpostosTotal: custoImpostos,
    depreciacaoTotal: custoDepreciacao,
    outrosCustosTotal: custoOutros,

    custoFixoTotal,
    custoVariavelTotal,
    custoTotal,

    custoPorCabeca,
    custoPorCabecaDia,
    custoPorKgGanho,
    custoPorArrobaProduzida,

    participacaoFixoPercentual,
    participacaoVariavelPercentual,

    situacao,
    alertas,
  };
}