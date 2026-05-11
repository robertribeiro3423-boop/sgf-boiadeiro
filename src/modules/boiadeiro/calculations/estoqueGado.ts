import type {
  EstoqueGadoInput,
  EstoqueGadoOutput,
  EstoqueGadoCategoriaInput,
  EstoqueGadoCategoriaOutput,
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

function isEmptyCategory(cat: EstoqueGadoCategoriaInput): boolean {
  return (
    !cat.categoria?.trim() &&
    !cat.quantidade &&
    !cat.pesoMedioKg &&
    !cat.valorKg &&
    !cat.dataUltimaDosagem?.trim() &&
    !cat.diasRecomendadosReforco &&
    !cat.observacao?.trim()
  );
}

function diffDays(dateISO: string): number {
  const inputDate = new Date(dateISO);

  if (Number.isNaN(inputDate.getTime())) {
    throw new Error(`Data inválida: ${dateISO}`);
  }

  const today = new Date();
  const a = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const b = new Date(inputDate.getFullYear(), inputDate.getMonth(), inputDate.getDate());

  const diffMs = a.getTime() - b.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export function calcularEstoqueGado(input: EstoqueGadoInput): EstoqueGadoOutput {
  const alertas: string[] = [];

  const categoriasBase = (input.categorias || []).filter((cat) => !isEmptyCategory(cat));

  if (categoriasBase.length === 0) {
    throw new Error('Informe pelo menos uma categoria de gado.');
  }

  const categorias: EstoqueGadoCategoriaOutput[] = categoriasBase.map((cat, index) => {
    const categoria = cat.categoria?.trim() || `Categoria ${index + 1}`;

    if (!isNonNegativeInteger(cat.quantidade) || (cat.quantidade ?? 0) === 0) {
      throw new Error(`A categoria "${categoria}" precisa ter quantidade maior que zero.`);
    }

    if (!isPositiveNumber(cat.pesoMedioKg)) {
      throw new Error(`A categoria "${categoria}" precisa ter peso médio maior que zero.`);
    }

    const valorKg = isPositiveNumber(cat.valorKg) ? round(cat.valorKg) : 0;

    const quantidade = cat.quantidade as number;
    const pesoMedioKg = round(cat.pesoMedioKg as number);

    const pesoTotalKg = round(quantidade * pesoMedioKg);
    const valorTotal = round(pesoTotalKg * valorKg);

    let diasDesdeUltimaDosagem: number | undefined;
    let statusDosagem: string | undefined;

    if (cat.dataUltimaDosagem?.trim()) {
      diasDesdeUltimaDosagem = diffDays(cat.dataUltimaDosagem);

      if (isPositiveNumber(cat.diasRecomendadosReforco)) {
        const limite = cat.diasRecomendadosReforco as number;

        if (diasDesdeUltimaDosagem >= limite) {
          statusDosagem = 'Reforço vencido';
          alertas.push(`Categoria "${categoria}" está com reforço vencido.`);
        } else if (diasDesdeUltimaDosagem >= limite * 0.8) {
          statusDosagem = 'Reforço próximo';
        } else {
          statusDosagem = 'Em dia';
        }
      } else {
        statusDosagem = 'Dosagem registrada';
      }
    } else if (isPositiveNumber(cat.diasRecomendadosReforco)) {
      statusDosagem = 'Sem data da última dosagem';
      alertas.push(`Categoria "${categoria}" está sem data de dosagem informada.`);
    }

    return {
      categoria,
      quantidade,
      pesoMedioKg,
      valorKg,
      pesoTotalKg,
      valorTotal,
      dataUltimaDosagem: cat.dataUltimaDosagem?.trim() || undefined,
      diasDesdeUltimaDosagem,
      diasRecomendadosReforco: isPositiveNumber(cat.diasRecomendadosReforco)
        ? round(cat.diasRecomendadosReforco)
        : undefined,
      statusDosagem,
      observacao: cat.observacao?.trim() || undefined,
    };
  });

  const totalCategorias = categorias.length;
  const totalCabecas = categorias.reduce((acc, cat) => acc + cat.quantidade, 0);
  const totalPesoKg = round(categorias.reduce((acc, cat) => acc + cat.pesoTotalKg, 0));
  const totalValor = round(categorias.reduce((acc, cat) => acc + cat.valorTotal, 0));

  const pesoMedioGeralKg = totalCabecas > 0 ? round(totalPesoKg / totalCabecas) : 0;
  const valorMedioPorCabeca = totalCabecas > 0 ? round(totalValor / totalCabecas) : 0;
  const valorMedioPorKg = totalPesoKg > 0 ? round(totalValor / totalPesoKg) : 0;

  let situacao = 'Estoque calculado com sucesso.';

  if (totalCabecas <= 0) {
    situacao = 'Estoque vazio.';
  } else if (totalValor <= 0) {
    situacao = 'Estoque sem valorização informada.';
    alertas.push('Nenhum valor por kg foi informado nas categorias.');
  } else {
    situacao = 'Estoque avaliado com valor estimado.';
  }

  return {
    categorias,
    totalCategorias,
    totalCabecas,
    totalPesoKg,
    totalValor,
    pesoMedioGeralKg,
    valorMedioPorCabeca,
    valorMedioPorKg,
    situacao,
    alertas,
  };
}