'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularDiaria } from '@/modules/boiadeiro/calculations/calculoDiaria';
import type {
  CalculoDiariaInput,
  CalculoDiariaOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  quantidadeCabecas: string;
  diasNoSistema: string;

  custoPastoMensal: string;
  custoMaoObraMensal: string;
  custoSanidadeMensal: string;
  custoAdministrativoMensal: string;
  custoFinanceiroMensal: string;
  outrosCustosMensais: string;

  custoDiarioAdicionalPorCabeca: string;

  pesoInicialMedioKg: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  diasNoSistema: '120',

  custoPastoMensal: '2000',
  custoMaoObraMensal: '3000',
  custoSanidadeMensal: '600',
  custoAdministrativoMensal: '400',
  custoFinanceiroMensal: '1000',
  outrosCustosMensais: '500',

  custoDiarioAdicionalPorCabeca: '0',

  pesoInicialMedioKg: '300',
  pesoFinalMedioKg: '444',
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

export default function CalculoDiariaClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<CalculoDiariaOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: CalculoDiariaInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        diasNoSistema: toRequiredNumber(form.diasNoSistema, 'Dias no sistema'),

        custoPastoMensal: toNumber(form.custoPastoMensal),
        custoMaoObraMensal: toNumber(form.custoMaoObraMensal),
        custoSanidadeMensal: toNumber(form.custoSanidadeMensal),
        custoAdministrativoMensal: toNumber(form.custoAdministrativoMensal),
        custoFinanceiroMensal: toNumber(form.custoFinanceiroMensal),
        outrosCustosMensais: toNumber(form.outrosCustosMensais),

        custoDiarioAdicionalPorCabeca: toNumber(form.custoDiarioAdicionalPorCabeca),

        pesoInicialMedioKg: toNumber(form.pesoInicialMedioKg),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
      };

      const res = calcularDiaria(input);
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
          <h1 className="text-3xl font-bold">Cálculo da Diária</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Calcule quanto custa manter o lote por dia, por cabeça e no período.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados da diária</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
              />
              <Field
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handler('diasNoSistema')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos mensais</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Pasto mensal (R$)"
                value={form.custoPastoMensal}
                onChange={handler('custoPastoMensal')}
              />
              <Field
                label="Mão de obra mensal (R$)"
                value={form.custoMaoObraMensal}
                onChange={handler('custoMaoObraMensal')}
              />
              <Field
                label="Sanidade mensal (R$)"
                value={form.custoSanidadeMensal}
                onChange={handler('custoSanidadeMensal')}
              />
              <Field
                label="Administrativo mensal (R$)"
                value={form.custoAdministrativoMensal}
                onChange={handler('custoAdministrativoMensal')}
              />
              <Field
                label="Financeiro mensal (R$)"
                value={form.custoFinanceiroMensal}
                onChange={handler('custoFinanceiroMensal')}
              />
              <Field
                label="Outros custos mensais (R$)"
                value={form.outrosCustosMensais}
                onChange={handler('outrosCustosMensais')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos adicionais</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Custo diário adicional por cabeça (R$)"
                value={form.custoDiarioAdicionalPorCabeca}
                onChange={handler('custoDiarioAdicionalPorCabeca')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Ganho de peso</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Peso inicial médio (kg)"
                value={form.pesoInicialMedioKg}
                onChange={handler('pesoInicialMedioKg')}
                placeholder="Opcional"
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

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular diária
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
                Clique em <strong>Calcular diária</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Custo diário por cabeça"
                  value={formatCurrency(resultado.custoDiarioTotalPorCabeca)}
                />
                <StatCard
                  label="Custo diário do lote"
                  value={formatCurrency(resultado.custoDiarioTotalLote)}
                />
                <StatCard
                  label="Custo total do período"
                  value={formatCurrency(resultado.custoTotalPeriodo)}
                />
                <StatCard
                  label="Custo por cabeça no período"
                  value={formatCurrency(resultado.custoPorCabecaPeriodo)}
                />
                <StatCard
                  label="Situação"
                  value={resultado.situacao}
                />
                {resultado.custoPorArrobaProduzida !== undefined ? (
                  <StatCard
                    label="Custo por arroba produzida"
                    value={formatCurrency(resultado.custoPorArrobaProduzida)}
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
                label="Pasto mensal"
                value={formatCurrency(resultado.custoPastoMensal)}
              />
              <StatCard
                label="Mão de obra mensal"
                value={formatCurrency(resultado.custoMaoObraMensal)}
              />
              <StatCard
                label="Sanidade mensal"
                value={formatCurrency(resultado.custoSanidadeMensal)}
              />
              <StatCard
                label="Administrativo mensal"
                value={formatCurrency(resultado.custoAdministrativoMensal)}
              />
              <StatCard
                label="Financeiro mensal"
                value={formatCurrency(resultado.custoFinanceiroMensal)}
              />
              <StatCard
                label="Outros custos mensais"
                value={formatCurrency(resultado.outrosCustosMensais)}
              />
              <StatCard
                label="Custo mensal total"
                value={formatCurrency(resultado.custoMensalTotal)}
              />
              <StatCard
                label="Custo mensal rateado no período"
                value={formatCurrency(resultado.custoMensalRateadoTotal)}
              />
              <StatCard
                label="Custo base diário por cabeça"
                value={formatCurrency(resultado.custoDiarioBasePorCabeca)}
              />
              <StatCard
                label="Custo diário adicional por cabeça"
                value={formatCurrency(resultado.custoDiarioAdicionalPorCabeca)}
              />
              <StatCard
                label="Ganho total"
                value={
                  resultado.ganhoTotalKg !== undefined
                    ? `${formatNumber(resultado.ganhoTotalKg)} kg / ${formatNumber(
                        resultado.ganhoTotalArrobas ?? 0
                      )} @`
                    : '-'
                }
              />
              <StatCard
                label="Custo por kg de ganho"
                value={
                  resultado.custoPorKgGanho !== undefined
                    ? formatCurrency(resultado.custoPorKgGanho)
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