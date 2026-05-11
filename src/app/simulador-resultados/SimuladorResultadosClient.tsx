'use client';

import { useMemo, useState, type ChangeEvent } from 'react';
import { calcularSimuladorResultados } from '@/modules/boiadeiro/calculations/simuladorResultados';
import type {
  SimuladorResultadosInput,
  SimuladorResultadosOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';
import VoltarButton from '@/components/VoltarButton';

type FormState = {
  quantidadeCabecas: string;
  pesoInicialMedioKg: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;
  diasNoSistema: string;
  precoCompraTotal: string;
  precoCompraPorCabeca: string;
  precoVendaArroba: string;
  freteEntradaTotal: string;
  freteSaidaTotal: string;
  comissaoTotal: string;
  suplementacaoTotal: string;
  sanidadeTotal: string;
  diariaTotal: string;
  jurosTotal: string;
  outrosCustosTotais: string;
  mortalidadeCabecas: string;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  pesoInicialMedioKg: '300',
  pesoFinalMedioKg: '',
  ganhoMedioDiarioKg: '1.2',
  diasNoSistema: '120',
  precoCompraTotal: '',
  precoCompraPorCabeca: '4800',
  precoVendaArroba: '240',
  freteEntradaTotal: '1500',
  freteSaidaTotal: '1200',
  comissaoTotal: '800',
  suplementacaoTotal: '5000',
  sanidadeTotal: '600',
  diariaTotal: '3000',
  jurosTotal: '1000',
  outrosCustosTotais: '400',
  mortalidadeCabecas: '1',
};

function toNumber(value: string): number | undefined {
  const trimmed = value.trim();
  if (trimmed === '') return undefined;

  const parsed = Number(trimmed.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : undefined;
}

function toRequiredNumber(value: string, fieldName: string): number {
  const n = toNumber(value);
  if (typeof n !== 'number') {
    throw new Error(`Campo obrigatório inválido: ${fieldName}`);
  }
  return n;
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-zinc-900">{value}</p>
      {sub ? <p className="mt-1 text-xs text-zinc-500">{sub}</p> : null}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-700">{label}</span>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        inputMode="decimal"
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0 focus:border-emerald-500"
      />
    </label>
  );
}

export default function SimuladorResultadosClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<SimuladorResultadosOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const inputPreview = useMemo<SimuladorResultadosInput>(() => {
    return {
      quantidadeCabecas: toNumber(form.quantidadeCabecas) ?? 0,
      pesoInicialMedioKg: toNumber(form.pesoInicialMedioKg) ?? 0,
      pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
      ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
      diasNoSistema: toNumber(form.diasNoSistema),
      precoCompraTotal: toNumber(form.precoCompraTotal),
      precoCompraPorCabeca: toNumber(form.precoCompraPorCabeca),
      precoVendaArroba: toNumber(form.precoVendaArroba) ?? 0,
      freteEntradaTotal: toNumber(form.freteEntradaTotal),
      freteSaidaTotal: toNumber(form.freteSaidaTotal),
      comissaoTotal: toNumber(form.comissaoTotal),
      suplementacaoTotal: toNumber(form.suplementacaoTotal),
      sanidadeTotal: toNumber(form.sanidadeTotal),
      diariaTotal: toNumber(form.diariaTotal),
      jurosTotal: toNumber(form.jurosTotal),
      outrosCustosTotais: toNumber(form.outrosCustosTotais),
      mortalidadeCabecas: toNumber(form.mortalidadeCabecas),
    };
  }, [form]);

  const calcular = () => {
    setErro(null);

    try {
      const input: SimuladorResultadosInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoInicialMedioKg: toRequiredNumber(form.pesoInicialMedioKg, 'Peso inicial médio'),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
        diasNoSistema: toNumber(form.diasNoSistema),
        precoCompraTotal: toNumber(form.precoCompraTotal),
        precoCompraPorCabeca: toNumber(form.precoCompraPorCabeca),
        precoVendaArroba: toRequiredNumber(form.precoVendaArroba, 'Preço da arroba'),
        freteEntradaTotal: toNumber(form.freteEntradaTotal),
        freteSaidaTotal: toNumber(form.freteSaidaTotal),
        comissaoTotal: toNumber(form.comissaoTotal),
        suplementacaoTotal: toNumber(form.suplementacaoTotal),
        sanidadeTotal: toNumber(form.sanidadeTotal),
        diariaTotal: toNumber(form.diariaTotal),
        jurosTotal: toNumber(form.jurosTotal),
        outrosCustosTotais: toNumber(form.outrosCustosTotais),
        mortalidadeCabecas: toNumber(form.mortalidadeCabecas),
      };

      const res = calcularSimuladorResultados(input);
      setResultado(res);
    } catch (err) {
      setResultado(null);
      setErro(err instanceof Error ? err.message : 'Erro ao calcular.');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Simulador de Resultados</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Calculadora do boiadeiro para ver lucro, prejuízo, custo e ponto de equilíbrio.
            </p>
          </div>

          <VoltarButton />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados do lote</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
              />
              <Field
                label="Peso inicial médio (kg)"
                value={form.pesoInicialMedioKg}
                onChange={handler('pesoInicialMedioKg')}
              />
              <Field
                label="Peso final médio (kg)"
                value={form.pesoFinalMedioKg}
                onChange={handler('pesoFinalMedioKg')}
                placeholder="Opcional"
              />
              <Field
                label="Ganho médio diário (kg/dia)"
                value={form.ganhoMedioDiarioKg}
                onChange={handler('ganhoMedioDiarioKg')}
              />
              <Field
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handler('diasNoSistema')}
              />
              <Field
                label="Preço venda arroba (R$)"
                value={form.precoVendaArroba}
                onChange={handler('precoVendaArroba')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Compra</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Preço compra total (R$)"
                value={form.precoCompraTotal}
                onChange={handler('precoCompraTotal')}
                placeholder="Opcional"
              />
              <Field
                label="Preço compra por cabeça (R$)"
                value={form.precoCompraPorCabeca}
                onChange={handler('precoCompraPorCabeca')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field label="Frete entrada total (R$)" value={form.freteEntradaTotal} onChange={handler('freteEntradaTotal')} />
              <Field label="Frete saída total (R$)" value={form.freteSaidaTotal} onChange={handler('freteSaidaTotal')} />
              <Field label="Comissão total (R$)" value={form.comissaoTotal} onChange={handler('comissaoTotal')} />
              <Field label="Suplementação total (R$)" value={form.suplementacaoTotal} onChange={handler('suplementacaoTotal')} />
              <Field label="Sanidade total (R$)" value={form.sanidadeTotal} onChange={handler('sanidadeTotal')} />
              <Field label="Diária total (R$)" value={form.diariaTotal} onChange={handler('diariaTotal')} />
              <Field label="Juros total (R$)" value={form.jurosTotal} onChange={handler('jurosTotal')} />
              <Field label="Outros custos (R$)" value={form.outrosCustosTotais} onChange={handler('outrosCustosTotais')} />
              <Field label="Mortalidade (cabeças)" value={form.mortalidadeCabecas} onChange={handler('mortalidadeCabecas')} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular resultado
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm(initialState);
                  setResultado(null);
                  setErro(null);
                }}
                className="rounded-xl border border-zinc-300 px-5 py-3 font-semibold text-zinc-700 hover:bg-zinc-100"
              >
                Limpar
              </button>
            </div>

            {erro ? (
              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {erro}
              </div>
            ) : null}

            <div className="mt-6 rounded-xl bg-zinc-100 p-4 text-sm text-zinc-700">
              <p className="font-semibold">Prévia do que será calculado:</p>
              <p className="mt-1">
                Lote com <strong>{inputPreview.quantidadeCabecas || 0}</strong> cabeças, peso inicial médio de{' '}
                <strong>{inputPreview.pesoInicialMedioKg || 0} kg</strong> e preço da arroba de{' '}
                <strong>{formatCurrency(inputPreview.precoVendaArroba || 0)}</strong>.
              </p>
            </div>
          </section>

          <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Resultado</h2>

            {!resultado ? (
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-500">
                Clique em <strong>Calcular resultado</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Lucro líquido"
                  value={formatCurrency(resultado.lucroLiquido)}
                  sub={resultado.lucroLiquido >= 0 ? 'Operação no lucro' : 'Operação no prejuízo'}
                />
                <StatCard
                  label="Margem"
                  value={formatPercent(resultado.margemPercentual)}
                  sub="Sobre a receita bruta"
                />
                <StatCard
                  label="ROI"
                  value={formatPercent(resultado.roiPercentual)}
                  sub="Retorno sobre o custo"
                />
                <StatCard label="Custo total" value={formatCurrency(resultado.custoTotal)} />
                <StatCard label="Receita bruta" value={formatCurrency(resultado.receitaBruta)} />
                <StatCard
                  label="Ponto de equilíbrio"
                  value={formatCurrency(resultado.pontoEquilibrioPrecoArroba)}
                  sub="Preço mínimo da arroba"
                />
                <StatCard label="Custo por arroba" value={formatCurrency(resultado.custoPorArroba)} />
                <StatCard
                  label="Ganho total"
                  value={`${formatNumber(resultado.ganhoTotalKg)} kg / ${formatNumber(resultado.ganhoTotalArrobas)} @`}
                />
              </div>
            )}
          </aside>
        </div>

        {resultado ? (
          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhamento</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Animais comprados" value={String(resultado.animaisComprados)} />
              <StatCard label="Animais vendidos" value={String(resultado.animaisVendidos)} />
              <StatCard label="Animais mortos" value={String(resultado.animaisMortos)} />
              <StatCard label="Peso final médio" value={`${formatNumber(resultado.pesoFinalMedioKg)} kg`} />
              <StatCard label="Peso inicial total" value={`${formatNumber(resultado.pesoInicialTotalKg)} kg`} />
              <StatCard label="Peso final total" value={`${formatNumber(resultado.pesoFinalTotalKg)} kg`} />
              <StatCard label="Ganho por cabeça" value={`${formatNumber(resultado.ganhoPorCabecaKg)} kg`} />
              <StatCard label="Arrobas vendidas" value={`${formatNumber(resultado.arrobasVendidas)} @`} />
              <StatCard label="Custo por cabeça comprada" value={formatCurrency(resultado.custoPorCabecaComprada)} />
              <StatCard label="Custo por cabeça vendida" value={formatCurrency(resultado.custoPorCabecaVendida)} />
              <StatCard label="Lucro por cabeça comprada" value={formatCurrency(resultado.lucroPorCabecaComprada)} />
              <StatCard label="Lucro por arroba" value={formatCurrency(resultado.lucroPorArroba)} />
            </div>

            {resultado.alertas.length > 0 ? (
              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-semibold text-amber-900">Alertas</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-amber-900">
                  {resultado.alertas.map((alerta, index) => (
                    <li key={index}>{alerta}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </main>
  );
}