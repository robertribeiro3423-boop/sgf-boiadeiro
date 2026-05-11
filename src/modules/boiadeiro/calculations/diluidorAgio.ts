import type {
  DiluidorAgioInput,
  DiluidorAgioOutput,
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

export function calcularDiluidorAgio(
  input: DiluidorAgioInput
): DiluidorAgioOutput {
  const alertas: string[] = [];

  const {
    quantidadeCabecas,
    pesoCompraMedioKg,
    pesoVendaMedioKg,
    ganhoMedioDiarioKg,
    diasNoSistema,
    precoReferenciaPorCabeca,
    precoPagoPorCabeca,
    precoVendaArroba,
  } = input;

  if (!isNonNegativeInteger(quantidadeCabecas) || quantidadeCabecas === 0) {
    throw new Error('Quantidade de cabeças deve ser um inteiro maior que zero.');
  }

  if (!isPositiveNumber(pesoCompraMedioKg)) {
    throw new Error('Peso de compra médio deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoReferenciaPorCabeca)) {
    throw new Error('Preço de referência por cabeça deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoPagoPorCabeca)) {
    throw new Error('Preço pago por cabeça deve ser maior que zero.');
  }

  if (!isPositiveNumber(precoVendaArroba)) {
    throw new Error('Preço de venda da arroba deve ser maior que zero.');
  }

  let pesoVendaCalculado = pesoVendaMedioKg;

  if (!isPositiveNumber(pesoVendaCalculado)) {
    if (isPositiveNumber(ganhoMedioDiarioKg) && isPositiveNumber(diasNoSistema)) {
      pesoVendaCalculado = pesoCompraMedioKg + ganhoMedioDiarioKg * diasNoSistema;
      alertas.push(
        'Peso de venda calculado com base no ganho médio diário e nos dias no sistema.'
      );
    } else {
      throw new Error(
        'Informe o peso de venda médio ou ganho médio diário + dias no sistema.'
      );
    }
  }

  const pesoCompraArrobasPorCabeca = round(pesoCompraMedioKg / ARROBA_KG);
  const pesoVendaArrobasPorCabeca = round(pesoVendaCalculado / ARROBA_KG);

  const ganhoPorCabecaKg = round(pesoVendaCalculado - pesoCompraMedioKg);
  const ganhoPorCabecaArrobas = round(ganhoPorCabecaKg / ARROBA_KG);

  const ganhoTotalKg = round(ganhoPorCabecaKg * quantidadeCabecas);
  const ganhoTotalArrobas = round(ganhoPorCabecaArrobas * quantidadeCabecas);

  const agioPorCabeca = round(precoPagoPorCabeca - precoReferenciaPorCabeca);
  const agioTotal = round(agioPorCabeca * quantidadeCabecas);

  const agioPorArrobaComprada =
    pesoCompraArrobasPorCabeca > 0
      ? round(agioPorCabeca / pesoCompraArrobasPorCabeca)
      : 0;

  const agioDiluidoPorArrobaProduzida =
    ganhoTotalArrobas > 0 ? round(agioTotal / ganhoTotalArrobas) : 0;

  const agioDiluidoPorArrobaVendida =
    pesoVendaArrobasPorCabeca * quantidadeCabecas > 0
      ? round(agioTotal / (pesoVendaArrobasPorCabeca * quantidadeCabecas))
      : 0;

  const arrobasNecessariasParaCobrirAgio =
    agioTotal > 0 ? round(agioTotal / precoVendaArroba) : 0;

  const kgNecessariosParaCobrirAgio = round(
    arrobasNecessariasParaCobrirAgio * ARROBA_KG
  );

  const impactoPercentualNoPrecoCompra =
    precoReferenciaPorCabeca > 0
      ? round((agioPorCabeca / precoReferenciaPorCabeca) * 100)
      : 0;

  if (agioPorCabeca > 0) {
    alertas.push('Há ágio na compra. Ele precisa ser diluído no ganho de peso.');
  } else if (agioPorCabeca < 0) {
    alertas.push('Você comprou abaixo da referência (deságio).');
  } else {
    alertas.push('Compra sem ágio.');
  }

  if (ganhoTotalArrobas <= 0) {
    alertas.push('Não há ganho de peso suficiente para diluir o ágio.');
  }

  return {
    quantidadeCabecas,

    pesoCompraMedioKg: round(pesoCompraMedioKg),
    pesoVendaMedioKg: round(pesoVendaCalculado),

    pesoCompraArrobasPorCabeca,
    pesoVendaArrobasPorCabeca,

    ganhoPorCabecaKg,
    ganhoPorCabecaArrobas,
    ganhoTotalKg,
    ganhoTotalArrobas,

    precoReferenciaPorCabeca: round(precoReferenciaPorCabeca),
    precoPagoPorCabeca: round(precoPagoPorCabeca),

    agioPorCabeca,
    agioTotal,
    agioPorArrobaComprada,

    agioDiluidoPorArrobaProduzida,
    agioDiluidoPorArrobaVendida,

    arrobasNecessariasParaCobrirAgio,
    kgNecessariosParaCobrirAgio,

    impactoPercentualNoPrecoCompra,

    alertas,
  };
}