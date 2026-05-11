'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularTaxaLotacao } from '@/modules/boiadeiro/calculations/taxaLotacao';
import type {
  TaxaLotacaoInput,
  TaxaLotacaoOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatNumber,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  areaHectares: string;
  quantidadeCabecas: string;
  pesoMedioKg: string;
  pesoReferenciaUA: string;
  capacidadeIdealUAPorHa: string;
};

const initialState: FormState = {
  areaHectares: '20',
  quantidadeCabecas: '50',
  pesoMedioKg: '300',
  pesoReferenciaUA: '450',
  capacidadeIdealUAPorHa: '2',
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

export default function TaxaLotacaoClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<TaxaLotacaoOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: TaxaLotacaoInput = {
        areaHectares: toRequiredNumber(form.areaHectares, 'Área em hectares'),
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoMedioKg: toRequiredNumber(form.pesoMedioKg, 'Peso médio'),
        pesoReferenciaUA: toNumber(form.pesoReferenciaUA),
        capacidadeIdealUAPorHa: toNumber(form.capacidadeIdealUAPorHa),
      };

      const res = calcularTaxaLotacao(input);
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
          <h1 className="text-3xl font-bold">Taxa de Lotação</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Calcule UA, UA/ha, cabeças por hectare e peso vivo por hectare.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados da área</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Área em hectares"
                value={form.areaHectares}
                onChange={handler('areaHectares')}
              />
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
              />
              <Field
                label="Peso médio (kg)"
                value={form.pesoMedioKg}
                onChange={handler('pesoMedioKg')}
              />
              <Field
                label="Peso de referência da UA"
                value={form.pesoReferenciaUA}
                onChange={handler('pesoReferenciaUA')}
              />
              <Field
                label="Capacidade ideal UA/ha"
                value={form.capacidadeIdealUAPorHa}
                onChange={handler('capacidadeIdealUAPorHa')}
                placeholder="Opcional"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular lotação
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
                Clique em <strong>Calcular lotação</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard label="UA total" value={formatNumber(resultado.uaTotal)} />
                <StatCard label="UA por hectare" value={formatNumber(resultado.uaPorHa)} />
                <StatCard
                  label="Cabeças por hectare"
                  value={formatNumber(resultado.cabeçasPorHa)}
                />
                <StatCard
                  label="Kg de PV por hectare"
                  value={`${formatNumber(resultado.kgPVPorHa)} kg`}
                />
                <StatCard label="Situação" value={resultado.situacao} />
                {resultado.ocupacaoPercentual !== undefined ? (
                  <StatCard
                    label="Ocupação da capacidade ideal"
                    value={`${formatNumber(resultado.ocupacaoPercentual)}%`}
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
              <StatCard label="Área (ha)" value={formatNumber(resultado.areaHectares)} />
              <StatCard label="Cabeças" value={String(resultado.quantidadeCabecas)} />
              <StatCard label="Peso médio" value={`${formatNumber(resultado.pesoMedioKg)} kg`} />
              <StatCard
                label="Peso total"
                value={`${formatNumber(resultado.pesoTotalKg)} kg`}
              />
              <StatCard
                label="Peso de referência UA"
                value={`${formatNumber(resultado.pesoReferenciaUA)} kg`}
              />
              <StatCard label="UA por cabeça" value={formatNumber(resultado.uaPorCabeca)} />
              <StatCard
                label="Capacidade ideal UA/ha"
                value={
                  resultado.capacidadeIdealUAPorHa !== undefined
                    ? formatNumber(resultado.capacidadeIdealUAPorHa)
                    : '-'
                }
              />
              <StatCard
                label="Ocupação percentual"
                value={
                  resultado.ocupacaoPercentual !== undefined
                    ? `${formatNumber(resultado.ocupacaoPercentual)}%`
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