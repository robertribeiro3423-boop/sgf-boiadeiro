export interface SimuladorResultadosInput {
  quantidadeCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg?: number;

  // Se você ainda não souber o peso final, pode informar:
  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  // Compra: use um dos 2 campos abaixo
  precoCompraTotal?: number;
  precoCompraPorCabeca?: number;

  // Venda por arroba
  precoVendaArroba: number;

  // Custos opcionais
  freteEntradaTotal?: number;
  freteSaidaTotal?: number;
  comissaoTotal?: number;
  suplementacaoTotal?: number;
  sanidadeTotal?: number;
  diariaTotal?: number;
  jurosTotal?: number;
  outrosCustosTotais?: number;

  // Mortalidade do lote
  mortalidadeCabecas?: number;
}

export interface SimuladorResultadosOutput {
  animaisComprados: number;
  animaisVendidos: number;
  animaisMortos: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg: number;

  pesoInicialTotalKg: number;
  pesoFinalTotalKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  arrobasVendidas: number;

  custoCompraTotal: number;
  custoOperacionalTotal: number;
  custoTotal: number;

  receitaBruta: number;
  lucroLiquido: number;

  margemPercentual: number;
  roiPercentual: number;

  custoPorCabecaComprada: number;
  custoPorCabecaVendida: number;
  custoPorArroba: number;

  lucroPorCabecaComprada: number;
  lucroPorCabecaVendida: number;
  lucroPorArroba: number;

  custoMedioDiarioPorCabeca?: number;
  custoMedioDiarioLote?: number;
  gmdKgDia?: number;

  pontoEquilibrioPrecoArroba: number;

  alertas: string[];
}

export interface DiluidorAgioInput {
  quantidadeCabecas: number;

  pesoCompraMedioKg: number;
  pesoVendaMedioKg?: number;

  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  precoReferenciaPorCabeca: number;
  precoPagoPorCabeca: number;
  precoVendaArroba: number;
}

export interface DiluidorAgioOutput {
  quantidadeCabecas: number;

  pesoCompraMedioKg: number;
  pesoVendaMedioKg: number;

  pesoCompraArrobasPorCabeca: number;
  pesoVendaArrobasPorCabeca: number;

  ganhoPorCabecaKg: number;
  ganhoPorCabecaArrobas: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  precoReferenciaPorCabeca: number;
  precoPagoPorCabeca: number;

  agioPorCabeca: number;
  agioTotal: number;
  agioPorArrobaComprada: number;

  agioDiluidoPorArrobaProduzida: number;
  agioDiluidoPorArrobaVendida: number;

  arrobasNecessariasParaCobrirAgio: number;
  kgNecessariosParaCobrirAgio: number;

  impactoPercentualNoPrecoCompra: number;

  alertas: string[];
}
export interface CalculoSuplementacaoInput {
  quantidadeCabecas: number;
  pesoMedioKg: number;

  tipoSuplemento?: string;

  // Use um dos 2:
  consumoKgPorCabecaDia?: number;
  consumoPercentualPesoVivo?: number;

  precoKgSuplemento: number;
  diasSuplementacao: number;

  // Use um dos 2:
  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;
}

export interface CalculoSuplementacaoOutput {
  quantidadeCabecas: number;
  pesoMedioKg: number;
  pesoFinalMedioKg: number;

  tipoSuplemento?: string;
  consumoPercentualPesoVivo?: number;

  consumoKgPorCabecaDia: number;
  consumoTotalKg: number;

  precoKgSuplemento: number;
  diasSuplementacao: number;

  custoDiarioPorCabeca: number;
  custoDiarioLote: number;
  custoTotal: number;
  custoPorCabeca: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  custoPorKgGanho: number;
  custoPorArrobaProduzida: number;

  alertas: string[];
}
export interface CalculoSuplementacaoInput {
  quantidadeCabecas: number;
  pesoMedioKg: number;
  tipoSuplemento?: string;
  consumoKgPorCabecaDia?: number;
  consumoPercentualPesoVivo?: number;
  precoKgSuplemento: number;
  diasSuplementacao: number;
  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;
}

export interface CalculoSuplementacaoOutput {
  quantidadeCabecas: number;
  pesoMedioKg: number;
  pesoFinalMedioKg: number;

  tipoSuplemento?: string;
  consumoPercentualPesoVivo?: number;

  consumoKgPorCabecaDia: number;
  consumoTotalKg: number;

  precoKgSuplemento: number;
  diasSuplementacao: number;

  custoDiarioPorCabeca: number;
  custoDiarioLote: number;
  custoTotal: number;
  custoPorCabeca: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  custoPorKgGanho: number;
  custoPorArrobaProduzida: number;

  alertas: string[];
}
export interface TaxaLotacaoInput {
  areaHectares: number;
  quantidadeCabecas: number;
  pesoMedioKg: number;

  // padrão de cálculo de UA
  pesoReferenciaUA?: number;

  // opcional: capacidade ideal esperada para comparação
  capacidadeIdealUAPorHa?: number;
}

export interface TaxaLotacaoOutput {
  areaHectares: number;
  quantidadeCabecas: number;
  pesoMedioKg: number;

  pesoTotalKg: number;

  pesoReferenciaUA: number;

  uaPorCabeca: number;
  uaTotal: number;
  uaPorHa: number;

  cabeçasPorHa: number;
  kgPVPorHa: number;

  capacidadeIdealUAPorHa?: number;
  ocupacaoPercentual?: number;

  situacao: string;
  alertas: string[];
}
export interface CalculoDiariaInput {
  quantidadeCabecas: number;
  diasNoSistema: number;

  custoPastoMensal?: number;
  custoMaoObraMensal?: number;
  custoSanidadeMensal?: number;
  custoAdministrativoMensal?: number;
  custoFinanceiroMensal?: number;
  outrosCustosMensais?: number;

  custoDiarioAdicionalPorCabeca?: number;

  pesoInicialMedioKg?: number;
  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;
}

export interface CalculoDiariaOutput {
  quantidadeCabecas: number;
  diasNoSistema: number;

  custoPastoMensal: number;
  custoMaoObraMensal: number;
  custoSanidadeMensal: number;
  custoAdministrativoMensal: number;
  custoFinanceiroMensal: number;
  outrosCustosMensais: number;

  custoMensalTotal: number;
  custoMensalRateadoTotal: number;

  custoDiarioAdicionalPorCabeca: number;
  custoDiarioAdicionalLote: number;

  custoDiarioBaseLote: number;
  custoDiarioBasePorCabeca: number;

  custoDiarioTotalLote: number;
  custoDiarioTotalPorCabeca: number;

  custoTotalPeriodo: number;
  custoPorCabecaPeriodo: number;

  pesoInicialMedioKg?: number;
  pesoFinalMedioKg?: number;

  ganhoPorCabecaKg?: number;
  ganhoTotalKg?: number;
  ganhoTotalArrobas?: number;
  gmdKgDia?: number;

  custoPorKgGanho?: number;
  custoPorArrobaProduzida?: number;

  situacao: string;
  alertas: string[];
}
export interface ApuracaoAnualInput {
  ano?: number;

  receitaVendaTotal: number;
  receitaOutrasTotal?: number;

  custoCompraTotal?: number;
  custoSuplementacaoTotal?: number;
  custoPastoTotal?: number;
  custoMaoObraTotal?: number;
  custoSanidadeTotal?: number;
  custoAdministrativoTotal?: number;
  custoFinanceiroTotal?: number;
  custoLogisticaTotal?: number;
  custoImpostosTotal?: number;
  depreciacaoTotal?: number;
  perdasTotal?: number;
  outrosCustosTotal?: number;

  quantidadeCabecas?: number;
  quantidadeLotes?: number;
}

export interface ApuracaoAnualOutput {
  ano?: number;

  receitaVendaTotal: number;
  receitaOutrasTotal: number;
  receitaBrutaTotal: number;

  custoCompraTotal: number;
  custoSuplementacaoTotal: number;
  custoPastoTotal: number;
  custoMaoObraTotal: number;
  custoSanidadeTotal: number;
  custoAdministrativoTotal: number;
  custoFinanceiroTotal: number;
  custoLogisticaTotal: number;
  custoImpostosTotal: number;
  depreciacaoTotal: number;
  perdasTotal: number;
  outrosCustosTotal: number;

  custoOperacionalTotal: number;
  custoTotal: number;

  lucroLiquido: number;
  margemPercentual: number;
  roiPercentual: number;

  receitaMensalMedia: number;
  custoMensalMedio: number;
  lucroMensalMedio: number;

  quantidadeCabecas?: number;
  quantidadeLotes?: number;

  receitaPorCabeca?: number;
  custoPorCabeca?: number;
  lucroPorCabeca?: number;

  receitaPorLote?: number;
  custoPorLote?: number;
  lucroPorLote?: number;

  situacao: string;
  alertas: string[];
}

export interface PontoEquilibrioInput {
  custoTotal?: number;

  custoCompraTotal?: number;
  custosOperacionaisTotal?: number;

  arrobasEsperadasVenda?: number;
  quantidadeCabecas?: number;
  pesoFinalMedioKg?: number;

  precoVendaAtualArroba?: number;
  margemDesejadaPercentual?: number;
}

export interface PontoEquilibrioOutput {
  custoTotal: number;
  custoCompraTotal: number;
  custosOperacionaisTotal: number;

  arrobasEsperadasVenda: number;
  quantidadeCabecas?: number;
  pesoFinalMedioKg?: number;

  precoEquilibrioArroba: number;
  precoEquilibrioKg: number;
  precoEquilibrioCabeca: number;

  precoMetaArroba: number;
  precoMetaKg: number;
  precoMetaCabeca: number;

  precoVendaAtualArroba?: number;
  receitaNoPrecoAtual?: number;
  lucroNoPrecoAtual?: number;
  margemNoPrecoAtual?: number;
  diferencaParaPrecoAtual?: number;

  margemDesejadaPercentual: number;
  situacao: string;
  alertas: string[];
}
export interface CustoProducaoInput {
  quantidadeCabecas: number;
  diasNoSistema?: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;

  custoPastoTotal?: number;
  custoRacaoTotal?: number;
  custoSuplementoTotal?: number;
  custoSanidadeTotal?: number;
  custoMaoObraTotal?: number;
  custoLogisticaTotal?: number;
  custoAdministrativoTotal?: number;
  custoFinanceiroTotal?: number;
  custoImpostosTotal?: number;
  depreciacaoTotal?: number;
  outrosCustosTotal?: number;
}

export interface CustoProducaoOutput {
  quantidadeCabecas: number;
  diasNoSistema?: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  custoPastoTotal: number;
  custoRacaoTotal: number;
  custoSuplementoTotal: number;
  custoSanidadeTotal: number;
  custoMaoObraTotal: number;
  custoLogisticaTotal: number;
  custoAdministrativoTotal: number;
  custoFinanceiroTotal: number;
  custoImpostosTotal: number;
  depreciacaoTotal: number;
  outrosCustosTotal: number;

  custoFixoTotal: number;
  custoVariavelTotal: number;
  custoTotal: number;

  custoPorCabeca: number;
  custoPorCabecaDia?: number;
  custoPorKgGanho: number;
  custoPorArrobaProduzida: number;

  participacaoFixoPercentual: number;
  participacaoVariavelPercentual: number;

  situacao: string;
  alertas: string[];
}
export interface SimuladorCompraOfertaInput {
  nomeOferta?: string;
  fornecedor?: string;

  quantidadeCabecas: number;
  pesoCompraMedioKg: number;

  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  precoCompraPorCabeca: number;
  precoVendaArroba: number;

  freteTotal?: number;
  comissaoTotal?: number;
  suplementacaoTotal?: number;
  sanidadeTotal?: number;
  diariaTotal?: number;
  jurosTotal?: number;
  outrosCustosTotal?: number;

  mortalidadeCabecas?: number;
}

export interface SimuladorCompraOfertaOutput {
  indice: number;
  nomeOferta: string;
  fornecedor?: string;

  quantidadeCabecas: number;
  animaisVendidos: number;
  animaisMortos: number;

  pesoCompraMedioKg: number;
  pesoFinalMedioKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  arrobasVendidas: number;

  precoCompraPorCabeca: number;
  precoCompraTotal: number;
  precoCompraPorArroba: number;

  precoVendaArroba: number;

  freteTotal: number;
  comissaoTotal: number;
  suplementacaoTotal: number;
  sanidadeTotal: number;
  diariaTotal: number;
  jurosTotal: number;
  outrosCustosTotal: number;

  custoOperacionalTotal: number;
  custoTotal: number;

  receitaBruta: number;
  lucroLiquido: number;

  margemPercentual: number;
  roiPercentual: number;

  custoPorCabecaComprada: number;
  custoPorCabecaVendida: number;
  lucroPorCabecaComprada: number;
  lucroPorCabecaVendida: number;

  custoPorArroba: number;
  lucroPorArroba: number;

  pontoEquilibrioArroba: number;

  situacao: string;
  alertas: string[];

  posicaoRanking?: number;
}

export interface SimuladorCompraInput {
  ofertas: SimuladorCompraOfertaInput[];
}

export interface SimuladorCompraOutput {
  ofertas: SimuladorCompraOfertaOutput[];
  ranking: SimuladorCompraOfertaOutput[];
  melhorOferta?: SimuladorCompraOfertaOutput;
}
export interface FechamentoLoteInput {
  loteNome?: string;

  quantidadeInicialCabecas: number;
  quantidadeMortaCabecas?: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg?: number;
  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  precoCompraTotal?: number;
  precoCompraPorCabeca?: number;
  precoVendaArroba: number;

  freteEntradaTotal?: number;
  freteSaidaTotal?: number;
  comissaoTotal?: number;
  suplementacaoTotal?: number;
  sanidadeTotal?: number;
  diariaTotal?: number;
  jurosTotal?: number;
  outrosCustosTotal?: number;
}

export interface FechamentoLoteOutput {
  loteNome?: string;

  quantidadeInicialCabecas: number;
  quantidadeVendidaCabecas: number;
  quantidadeMortaCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg: number;

  pesoInicialTotalKg: number;
  pesoFinalTotalKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;
  ganhoTotalArrobas: number;

  precoCompraTotal: number;
  precoCompraPorCabeca: number;
  precoCompraPorArroba: number;

  precoVendaArroba: number;

  freteEntradaTotal: number;
  freteSaidaTotal: number;
  comissaoTotal: number;
  suplementacaoTotal: number;
  sanidadeTotal: number;
  diariaTotal: number;
  jurosTotal: number;
  outrosCustosTotal: number;

  custoOperacionalTotal: number;
  custoTotal: number;

  receitaBruta: number;
  lucroLiquido: number;

  margemPercentual: number;
  roiPercentual: number;

  custoPorCabecaComprada: number;
  custoPorCabecaVendida: number;
  lucroPorCabecaComprada: number;
  lucroPorCabecaVendida: number;

  custoPorArroba: number;
  lucroPorArroba: number;

  precoEquilibrioArroba: number;

  diasNoSistema?: number;
  gmdKgDia?: number;

  situacao: string;
  alertas: string[];
}
export interface EstoqueGadoCategoriaInput {
  categoria: string;
  quantidade?: number;
  pesoMedioKg?: number;
  valorKg?: number;
  dataUltimaDosagem?: string;
  diasRecomendadosReforco?: number;
  observacao?: string;
}

export interface EstoqueGadoCategoriaOutput {
  categoria: string;
  quantidade: number;
  pesoMedioKg: number;
  valorKg: number;

  pesoTotalKg: number;
  valorTotal: number;

  dataUltimaDosagem?: string;
  diasDesdeUltimaDosagem?: number;
  diasRecomendadosReforco?: number;
  statusDosagem?: string;

  observacao?: string;
}

export interface EstoqueGadoInput {
  categorias: EstoqueGadoCategoriaInput[];
}

export interface EstoqueGadoOutput {
  categorias: EstoqueGadoCategoriaOutput[];

  totalCategorias: number;
  totalCabecas: number;
  totalPesoKg: number;
  totalValor: number;

  pesoMedioGeralKg: number;
  valorMedioPorCabeca: number;
  valorMedioPorKg: number;

  situacao: string;
  alertas: string[];
}
export interface FunruralInput {
  quantidadeCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg?: number;

  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  precoVendaArroba: number;

  aplicarFunrural?: boolean;
  percentualFunrural?: number;
}

export interface FunruralOutput {
  quantidadeCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg: number;

  pesoInicialTotalKg: number;
  pesoFinalTotalKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;

  arrobasVendidas: number;
  precoVendaArroba: number;

  receitaBruta: number;

  aplicarFunrural: boolean;
  percentualFunrural: number;

  funruralTotal: number;
  receitaLiquida: number;

  funruralPorCabeca: number;
  funruralPorArroba: number;

  impactoPercentual: number;

  gmdKgDia?: number;
  diasNoSistema?: number;

  alertas: string[];
}
export interface FunruralInput {
  quantidadeCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg?: number;

  ganhoMedioDiarioKg?: number;
  diasNoSistema?: number;

  precoVendaArroba: number;

  aplicarFunrural?: boolean;
}

export interface FunruralOutput {
  quantidadeCabecas: number;

  pesoInicialMedioKg: number;
  pesoFinalMedioKg: number;

  pesoInicialTotalKg: number;
  pesoFinalTotalKg: number;

  ganhoPorCabecaKg: number;
  ganhoTotalKg: number;

  arrobasVendidas: number;
  precoVendaArroba: number;

  receitaBruta: number;

  aplicarFunrural: boolean;
  percentualFunrural: number;

  funruralTotal: number;
  receitaLiquida: number;

  funruralPorCabeca: number;
  funruralPorArroba: number;

  impactoPercentual: number;

  gmdKgDia?: number;
  diasNoSistema?: number;

  alertas: string[];
}