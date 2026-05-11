'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularSuplementacao } from '@/modules/boiadeiro/calculations/calculoSuplementacao';
import type {
  CalculoSuplementacaoInput,
  CalculoSuplementacaoOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  quantidadeCabecas: string;
  pesoMedioKg: string;
  tipoSuplemento: string;
  consumoKgPorCabecaDia: string;
  consumoPercentualPesoVivo: string;
  precoKgSuplemento: string;
  diasSuplementacao: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  pesoMedioKg: '300',
  tipoSuplemento: 'Proteinado',
  consumoKgPorCabecaDia: '1.0',
  consumoPercentualPesoVivo: '',
  precoKgSuplemento: '4.50',
  diasSuplementacao: '120',
  pesoFinalMedioKg: '',
  ganhoMedioDiarioKg: '1.2',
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

export default function CalculoSuplementacaoClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<CalculoSuplementacaoOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: CalculoSuplementacaoInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoMedioKg: toRequiredNumber(form.pesoMedioKg, 'Peso médio'),
        tipoSuplemento: form.tipoSuplemento,
        consumoKgPorCabecaDia: toNumber(form.consumoKgPorCabecaDia),
        consumoPercentualPesoVivo: toNumber(form.consumoPercentualPesoVivo),
        precoKgSuplemento: toRequiredNumber(form.precoKgSuplemento, 'Preço do suplemento'),
        diasSuplementacao: toRequiredNumber(form.diasSuplementacao, 'Dias de suplementação'),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
      };

      const res = calcularSuplementacao(input);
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
          <h1 className="text-3xl font-bold">Cálculo de Suplementação</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Calcule consumo, custo diário, custo total e impacto da suplementação no lote.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados da suplementação</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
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
                label="Tipo de suplemento"
                value={form.tipoSuplemento}
                onChange={handler('tipoSuplemento')}
              />
              <Field
                label="Preço do suplemento (R$/kg)"
                value={form.precoKgSuplemento}
                onChange={handler('precoKgSuplemento')}
              />
              <Field
                label="Dias de suplementação"
                value={form.diasSuplementacao}
                onChange={handler('diasSuplementacao')}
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
                placeholder="Opcional"
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Consumo</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Consumo por cabeça/dia (kg)"
                value={form.consumoKgPorCabecaDia}
                onChange={handler('consumoKgPorCabecaDia')}
                placeholder="Opcional se preencher percentual"
              />
              <Field
                label="Consumo como % do peso vivo"
                value={form.consumoPercentualPesoVivo}
                onChange={handler('consumoPercentualPesoVivo')}
                placeholder="Opcional se preencher kg/dia"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular suplementação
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
                Clique em <strong>Calcular suplementação</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Custo total"
                  value={formatCurrency(resultado.custoTotal)}
                />
                <StatCard
                  label="Custo diário por cabeça"
                  value={formatCurrency(resultado.custoDiarioPorCabeca)}
                />
                <StatCard
                  label="Custo diário do lote"
                  value={formatCurrency(resultado.custoDiarioLote)}
                />
                <StatCard
                  label="Custo por cabeça"
                  value={formatCurrency(resultado.custoPorCabeca)}
                />
                <StatCard
                  label="Custo por arroba produzida"
                  value={formatCurrency(resultado.custoPorArrobaProduzida)}
                />
                <StatCard
                  label="Consumo total"
                  value={`${formatNumber(resultado.consumoTotalKg)} kg`}
                />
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
              <StatCard
                label="Quantidade de cabeças"
                value={String(resultado.quantidadeCabecas)}
              />
              <StatCard
                label="Peso médio"
                value={`${formatNumber(resultado.pesoMedioKg)} kg`}
              />
              <StatCard
                label="Peso final médio"
                value={`${formatNumber(resultado.pesoFinalMedioKg)} kg`}
              />
              <StatCard
                label="Tipo de suplemento"
                value={resultado.tipoSuplemento || '-'}
              />
              <StatCard
                label="Consumo por cabeça/dia"
                value={`${formatNumber(resultado.consumoKgPorCabecaDia)} kg`}
              />
              <StatCard
                label="Consumo percentual do peso vivo"
                value={
                  resultado.consumoPercentualPesoVivo !== undefined
                    ? formatPercent(resultado.consumoPercentualPesoVivo)
                    : '-'
                }
              />
              <StatCard
                label="Preço do suplemento"
                value={formatCurrency(resultado.precoKgSuplemento)}
              />
              <StatCard
                label="Custo por kg de ganho"
                value={formatCurrency(resultado.custoPorKgGanho)}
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