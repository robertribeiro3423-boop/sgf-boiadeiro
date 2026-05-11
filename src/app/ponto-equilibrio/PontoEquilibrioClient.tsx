'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularPontoEquilibrio } from '@/modules/boiadeiro/calculations/pontoEquilibrio';
import type {
  PontoEquilibrioInput,
  PontoEquilibrioOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  custoTotal: string;
  custoCompraTotal: string;
  custosOperacionaisTotal: string;

  arrobasEsperadasVenda: string;
  quantidadeCabecas: string;
  pesoFinalMedioKg: string;

  precoVendaAtualArroba: string;
  margemDesejadaPercentual: string;
};

const initialState: FormState = {
  custoTotal: '',
  custoCompraTotal: '300000',
  custosOperacionaisTotal: '40000',

  arrobasEsperadasVenda: '1450.40',
  quantidadeCabecas: '50',
  pesoFinalMedioKg: '444',

  precoVendaAtualArroba: '240',
  margemDesejadaPercentual: '10',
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

export default function PontoEquilibrioClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<PontoEquilibrioOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: PontoEquilibrioInput = {
        custoTotal: toNumber(form.custoTotal),
        custoCompraTotal: toNumber(form.custoCompraTotal),
        custosOperacionaisTotal: toNumber(form.custosOperacionaisTotal),

        arrobasEsperadasVenda: toNumber(form.arrobasEsperadasVenda),
        quantidadeCabecas: toNumber(form.quantidadeCabecas),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),

        precoVendaAtualArroba: toNumber(form.precoVendaAtualArroba),
        margemDesejadaPercentual: toNumber(form.margemDesejadaPercentual),
      };

      const res = calcularPontoEquilibrio(input);
      setResultado(res);
    } catch (err) {
      setResultado(null);
      setErro(err instanceof Error ? err.message : 'Erro ao calcular.');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
  <div>
    <h1 className="text-3xl font-bold">Título da Tela</h1>
    <p className="mt-2 text-sm text-zinc-600">Descrição da tela.</p>
  </div>

  <VoltarButton />
</div>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Ponto de Equilíbrio</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Descubra o preço mínimo da arroba para empatar e o preço meta para lucrar.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados do cálculo</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Custo total (opcional)"
                value={form.custoTotal}
                onChange={handler('custoTotal')}
                placeholder="Se preencher, usa este total"
              />
              <Field
                label="Custo de compra total (R$)"
                value={form.custoCompraTotal}
                onChange={handler('custoCompraTotal')}
              />
              <Field
                label="Custos operacionais total (R$)"
                value={form.custosOperacionaisTotal}
                onChange={handler('custosOperacionaisTotal')}
              />
              <Field
                label="Arrobas esperadas na venda"
                value={form.arrobasEsperadasVenda}
                onChange={handler('arrobasEsperadasVenda')}
                placeholder="Opcional se preencher peso e cabeças"
              />
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
                placeholder="Opcional"
              />
              <Field
                label="Peso final médio (kg)"
                value={form.pesoFinalMedioKg}
                onChange={handler('pesoFinalMedioKg')}
                placeholder="Opcional"
              />
              <Field
                label="Preço venda atual da arroba (R$)"
                value={form.precoVendaAtualArroba}
                onChange={handler('precoVendaAtualArroba')}
                placeholder="Opcional"
              />
              <Field
                label="Margem desejada (%)"
                value={form.margemDesejadaPercentual}
                onChange={handler('margemDesejadaPercentual')}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular ponto de equilíbrio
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
          </section>

          <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Resultado</h2>

            {!resultado ? (
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-500">
                Clique em <strong>Calcular ponto de equilíbrio</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Preço equilíbrio arroba"
                  value={formatCurrency(resultado.precoEquilibrioArroba)}
                />
                <StatCard
                  label="Preço meta arroba"
                  value={formatCurrency(resultado.precoMetaArroba)}
                />
                <StatCard
                  label="Situação"
                  value={resultado.situacao}
                />
                {resultado.precoVendaAtualArroba !== undefined ? (
                  <StatCard
                    label="Preço atual da arroba"
                    value={formatCurrency(resultado.precoVendaAtualArroba)}
                  />
                ) : null}
                {resultado.lucroNoPrecoAtual !== undefined ? (
                  <StatCard
                    label="Lucro no preço atual"
                    value={formatCurrency(resultado.lucroNoPrecoAtual)}
                  />
                ) : null}
              </div>
            )}
          </aside>
        </div>

        {resultado ? (
          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhamento</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Custo total"
                value={formatCurrency(resultado.custoTotal)}
              />
              <StatCard
                label="Custo de compra"
                value={formatCurrency(resultado.custoCompraTotal)}
              />
              <StatCard
                label="Custos operacionais"
                value={formatCurrency(resultado.custosOperacionaisTotal)}
              />
              <StatCard
                label="Arrobas esperadas"
                value={`${formatNumber(resultado.arrobasEsperadasVenda)} @`}
              />
              <StatCard
                label="Preço equilíbrio kg"
                value={formatCurrency(resultado.precoEquilibrioKg)}
              />
              <StatCard
                label="Preço equilíbrio por cabeça"
                value={formatCurrency(resultado.precoEquilibrioCabeca)}
              />
              <StatCard
                label="Preço meta kg"
                value={formatCurrency(resultado.precoMetaKg)}
              />
              <StatCard
                label="Preço meta por cabeça"
                value={formatCurrency(resultado.precoMetaCabeca)}
              />
              <StatCard
                label="Margem desejada"
                value={formatPercent(resultado.margemDesejadaPercentual)}
              />
              <StatCard
                label="Diferença p/ preço atual"
                value={
                  resultado.diferencaParaPrecoAtual !== undefined
                    ? formatCurrency(resultado.diferencaParaPrecoAtual)
                    : '-'
                }
              />
              <StatCard
                label="Receita no preço atual"
                value={
                  resultado.receitaNoPrecoAtual !== undefined
                    ? formatCurrency(resultado.receitaNoPrecoAtual)
                    : '-'
                }
              />
              <StatCard
                label="Margem no preço atual"
                value={
                  resultado.margemNoPrecoAtual !== undefined
                    ? formatPercent(resultado.margemNoPrecoAtual)
                    : '-'
                }
              />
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