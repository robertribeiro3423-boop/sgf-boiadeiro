'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularCustoProducao } from '@/modules/boiadeiro/calculations/custoProducao';
import type {
  CustoProducaoInput,
  CustoProducaoOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  quantidadeCabecas: string;
  diasNoSistema: string;

  pesoInicialMedioKg: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;

  custoPastoTotal: string;
  custoRacaoTotal: string;
  custoSuplementoTotal: string;
  custoSanidadeTotal: string;
  custoMaoObraTotal: string;
  custoLogisticaTotal: string;
  custoAdministrativoTotal: string;
  custoFinanceiroTotal: string;
  custoImpostosTotal: string;
  depreciacaoTotal: string;
  outrosCustosTotal: string;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  diasNoSistema: '120',

  pesoInicialMedioKg: '300',
  pesoFinalMedioKg: '',
  ganhoMedioDiarioKg: '1.2',

  custoPastoTotal: '20000',
  custoRacaoTotal: '15000',
  custoSuplementoTotal: '5000',
  custoSanidadeTotal: '600',
  custoMaoObraTotal: '3000',
  custoLogisticaTotal: '1200',
  custoAdministrativoTotal: '400',
  custoFinanceiroTotal: '1000',
  custoImpostosTotal: '500',
  depreciacaoTotal: '800',
  outrosCustosTotal: '300',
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

export default function CustoProducaoClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<CustoProducaoOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: CustoProducaoInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        diasNoSistema: toNumber(form.diasNoSistema),

        pesoInicialMedioKg: toRequiredNumber(form.pesoInicialMedioKg, 'Peso inicial médio'),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),

        custoPastoTotal: toNumber(form.custoPastoTotal),
        custoRacaoTotal: toNumber(form.custoRacaoTotal),
        custoSuplementoTotal: toNumber(form.custoSuplementoTotal),
        custoSanidadeTotal: toNumber(form.custoSanidadeTotal),
        custoMaoObraTotal: toNumber(form.custoMaoObraTotal),
        custoLogisticaTotal: toNumber(form.custoLogisticaTotal),
        custoAdministrativoTotal: toNumber(form.custoAdministrativoTotal),
        custoFinanceiroTotal: toNumber(form.custoFinanceiroTotal),
        custoImpostosTotal: toNumber(form.custoImpostosTotal),
        depreciacaoTotal: toNumber(form.depreciacaoTotal),
        outrosCustosTotal: toNumber(form.outrosCustosTotal),
      };

      const res = calcularCustoProducao(input);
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
          <h1 className="text-3xl font-bold">Custo de Produção</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Custo real para produzir peso no sistema, por cabeça, por dia, por kg e por arroba.
          </p>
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
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handler('diasNoSistema')}
                placeholder="Opcional"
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
                placeholder="Opcional"
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos variáveis</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field label="Pasto total (R$)" value={form.custoPastoTotal} onChange={handler('custoPastoTotal')} />
              <Field label="Ração total (R$)" value={form.custoRacaoTotal} onChange={handler('custoRacaoTotal')} />
              <Field label="Suplemento total (R$)" value={form.custoSuplementoTotal} onChange={handler('custoSuplementoTotal')} />
              <Field label="Sanidade total (R$)" value={form.custoSanidadeTotal} onChange={handler('custoSanidadeTotal')} />
              <Field label="Logística total (R$)" value={form.custoLogisticaTotal} onChange={handler('custoLogisticaTotal')} />
              <Field label="Outros custos totais (R$)" value={form.outrosCustosTotal} onChange={handler('outrosCustosTotal')} />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos fixos</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field label="Mão de obra total (R$)" value={form.custoMaoObraTotal} onChange={handler('custoMaoObraTotal')} />
              <Field label="Administrativo total (R$)" value={form.custoAdministrativoTotal} onChange={handler('custoAdministrativoTotal')} />
              <Field label="Financeiro total (R$)" value={form.custoFinanceiroTotal} onChange={handler('custoFinanceiroTotal')} />
              <Field label="Impostos total (R$)" value={form.custoImpostosTotal} onChange={handler('custoImpostosTotal')} />
              <Field label="Depreciação total (R$)" value={form.depreciacaoTotal} onChange={handler('depreciacaoTotal')} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular custo de produção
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
                Clique em <strong>Calcular custo de produção</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard label="Custo total" value={formatCurrency(resultado.custoTotal)} />
                <StatCard label="Custo por cabeça" value={formatCurrency(resultado.custoPorCabeca)} />
                <StatCard label="Custo por kg ganho" value={formatCurrency(resultado.custoPorKgGanho)} />
                <StatCard label="Custo por arroba produzida" value={formatCurrency(resultado.custoPorArrobaProduzida)} />
                <StatCard label="Situação" value={resultado.situacao} />
                {resultado.custoPorCabecaDia !== undefined ? (
                  <StatCard
                    label="Custo por cabeça/dia"
                    value={formatCurrency(resultado.custoPorCabecaDia)}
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
              <StatCard label="Quantidade de cabeças" value={String(resultado.quantidadeCabecas)} />
              <StatCard label="Peso inicial médio" value={`${formatNumber(resultado.pesoInicialMedioKg)} kg`} />
              <StatCard label="Peso final médio" value={`${formatNumber(resultado.pesoFinalMedioKg)} kg`} />
              <StatCard label="Ganho por cabeça" value={`${formatNumber(resultado.ganhoPorCabecaKg)} kg`} />
              <StatCard label="Ganho total" value={`${formatNumber(resultado.ganhoTotalKg)} kg`} />
              <StatCard label="Arrobas produzidas" value={`${formatNumber(resultado.ganhoTotalArrobas)} @`} />
              <StatCard label="Custo fixo total" value={formatCurrency(resultado.custoFixoTotal)} />
              <StatCard label="Custo variável total" value={formatCurrency(resultado.custoVariavelTotal)} />
              <StatCard label="Participação fixa" value={formatPercent(resultado.participacaoFixoPercentual)} />
              <StatCard label="Participação variável" value={formatPercent(resultado.participacaoVariavelPercentual)} />
              <StatCard label="Pasto" value={formatCurrency(resultado.custoPastoTotal)} />
              <StatCard label="Ração" value={formatCurrency(resultado.custoRacaoTotal)} />
              <StatCard label="Suplemento" value={formatCurrency(resultado.custoSuplementoTotal)} />
              <StatCard label="Sanidade" value={formatCurrency(resultado.custoSanidadeTotal)} />
              <StatCard label="Mão de obra" value={formatCurrency(resultado.custoMaoObraTotal)} />
              <StatCard label="Logística" value={formatCurrency(resultado.custoLogisticaTotal)} />
              <StatCard label="Administrativo" value={formatCurrency(resultado.custoAdministrativoTotal)} />
              <StatCard label="Financeiro" value={formatCurrency(resultado.custoFinanceiroTotal)} />
              <StatCard label="Impostos" value={formatCurrency(resultado.custoImpostosTotal)} />
              <StatCard label="Depreciação" value={formatCurrency(resultado.depreciacaoTotal)} />
              <StatCard label="Outros" value={formatCurrency(resultado.outrosCustosTotal)} />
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