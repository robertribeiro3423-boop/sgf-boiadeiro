'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularApuracaoAnual } from '@/modules/boiadeiro/calculations/apuracaoAnual';
import type {
  ApuracaoAnualInput,
  ApuracaoAnualOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  ano: string;

  receitaVendaTotal: string;
  receitaOutrasTotal: string;

  custoCompraTotal: string;
  custoSuplementacaoTotal: string;
  custoPastoTotal: string;
  custoMaoObraTotal: string;
  custoSanidadeTotal: string;
  custoAdministrativoTotal: string;
  custoFinanceiroTotal: string;
  custoLogisticaTotal: string;
  custoImpostosTotal: string;
  depreciacaoTotal: string;
  perdasTotal: string;
  outrosCustosTotal: string;

  quantidadeCabecas: string;
  quantidadeLotes: string;
};

const initialState: FormState = {
  ano: '2026',

  receitaVendaTotal: '600000',
  receitaOutrasTotal: '25000',

  custoCompraTotal: '300000',
  custoSuplementacaoTotal: '60000',
  custoPastoTotal: '40000',
  custoMaoObraTotal: '50000',
  custoSanidadeTotal: '10000',
  custoAdministrativoTotal: '15000',
  custoFinanceiroTotal: '12000',
  custoLogisticaTotal: '8000',
  custoImpostosTotal: '20000',
  depreciacaoTotal: '10000',
  perdasTotal: '5000',
  outrosCustosTotal: '7000',

  quantidadeCabecas: '1000',
  quantidadeLotes: '12',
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

export default function ApuracaoAnualClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<ApuracaoAnualOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: ApuracaoAnualInput = {
        ano: toNumber(form.ano),

        receitaVendaTotal: toRequiredNumber(form.receitaVendaTotal, 'Receita de venda total'),
        receitaOutrasTotal: toNumber(form.receitaOutrasTotal),

        custoCompraTotal: toNumber(form.custoCompraTotal),
        custoSuplementacaoTotal: toNumber(form.custoSuplementacaoTotal),
        custoPastoTotal: toNumber(form.custoPastoTotal),
        custoMaoObraTotal: toNumber(form.custoMaoObraTotal),
        custoSanidadeTotal: toNumber(form.custoSanidadeTotal),
        custoAdministrativoTotal: toNumber(form.custoAdministrativoTotal),
        custoFinanceiroTotal: toNumber(form.custoFinanceiroTotal),
        custoLogisticaTotal: toNumber(form.custoLogisticaTotal),
        custoImpostosTotal: toNumber(form.custoImpostosTotal),
        depreciacaoTotal: toNumber(form.depreciacaoTotal),
        perdasTotal: toNumber(form.perdasTotal),
        outrosCustosTotal: toNumber(form.outrosCustosTotal),

        quantidadeCabecas: toNumber(form.quantidadeCabecas),
        quantidadeLotes: toNumber(form.quantidadeLotes),
      };

      const res = calcularApuracaoAnual(input);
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
          <h1 className="text-3xl font-bold">Apuração de Resultados Anual</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Fechamento anual com receita, custos, lucro, margem e ROI.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Receitas do ano</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Ano"
                value={form.ano}
                onChange={handler('ano')}
              />
              <Field
                label="Receita de venda total (R$)"
                value={form.receitaVendaTotal}
                onChange={handler('receitaVendaTotal')}
              />
              <Field
                label="Receita outras (R$)"
                value={form.receitaOutrasTotal}
                onChange={handler('receitaOutrasTotal')}
                placeholder="Opcional"
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Custos do ano</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field label="Custo de compra (R$)" value={form.custoCompraTotal} onChange={handler('custoCompraTotal')} />
              <Field label="Custo de suplementação (R$)" value={form.custoSuplementacaoTotal} onChange={handler('custoSuplementacaoTotal')} />
              <Field label="Custo de pasto (R$)" value={form.custoPastoTotal} onChange={handler('custoPastoTotal')} />
              <Field label="Custo de mão de obra (R$)" value={form.custoMaoObraTotal} onChange={handler('custoMaoObraTotal')} />
              <Field label="Custo de sanidade (R$)" value={form.custoSanidadeTotal} onChange={handler('custoSanidadeTotal')} />
              <Field label="Custo administrativo (R$)" value={form.custoAdministrativoTotal} onChange={handler('custoAdministrativoTotal')} />
              <Field label="Custo financeiro (R$)" value={form.custoFinanceiroTotal} onChange={handler('custoFinanceiroTotal')} />
              <Field label="Custo de logística (R$)" value={form.custoLogisticaTotal} onChange={handler('custoLogisticaTotal')} />
              <Field label="Custo de impostos (R$)" value={form.custoImpostosTotal} onChange={handler('custoImpostosTotal')} />
              <Field label="Depreciação (R$)" value={form.depreciacaoTotal} onChange={handler('depreciacaoTotal')} />
              <Field label="Perdas (R$)" value={form.perdasTotal} onChange={handler('perdasTotal')} />
              <Field label="Outros custos (R$)" value={form.outrosCustosTotal} onChange={handler('outrosCustosTotal')} />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Escala do ano</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
                placeholder="Opcional"
              />
              <Field
                label="Quantidade de lotes"
                value={form.quantidadeLotes}
                onChange={handler('quantidadeLotes')}
                placeholder="Opcional"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular apuração anual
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
                Clique em <strong>Calcular apuração anual</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard label="Lucro líquido" value={formatCurrency(resultado.lucroLiquido)} />
                <StatCard label="Margem" value={formatPercent(resultado.margemPercentual)} />
                <StatCard label="ROI" value={formatPercent(resultado.roiPercentual)} />
                <StatCard label="Receita bruta" value={formatCurrency(resultado.receitaBrutaTotal)} />
                <StatCard label="Custo total" value={formatCurrency(resultado.custoTotal)} />
                <StatCard label="Custo mensal médio" value={formatCurrency(resultado.custoMensalMedio)} />
                <StatCard label="Lucro mensal médio" value={formatCurrency(resultado.lucroMensalMedio)} />
                <StatCard label="Situação" value={resultado.situacao} />
              </div>
            )}
          </aside>
        </div>

        {resultado ? (
          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhamento</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Ano" value={resultado.ano !== undefined ? String(resultado.ano) : '-'} />
              <StatCard label="Receita de venda" value={formatCurrency(resultado.receitaVendaTotal)} />
              <StatCard label="Receita outras" value={formatCurrency(resultado.receitaOutrasTotal)} />
              <StatCard label="Custo de compra" value={formatCurrency(resultado.custoCompraTotal)} />
              <StatCard label="Suplementação" value={formatCurrency(resultado.custoSuplementacaoTotal)} />
              <StatCard label="Pasto" value={formatCurrency(resultado.custoPastoTotal)} />
              <StatCard label="Mão de obra" value={formatCurrency(resultado.custoMaoObraTotal)} />
              <StatCard label="Sanidade" value={formatCurrency(resultado.custoSanidadeTotal)} />
              <StatCard label="Administrativo" value={formatCurrency(resultado.custoAdministrativoTotal)} />
              <StatCard label="Financeiro" value={formatCurrency(resultado.custoFinanceiroTotal)} />
              <StatCard label="Logística" value={formatCurrency(resultado.custoLogisticaTotal)} />
              <StatCard label="Impostos" value={formatCurrency(resultado.custoImpostosTotal)} />
              <StatCard label="Depreciação" value={formatCurrency(resultado.depreciacaoTotal)} />
              <StatCard label="Perdas" value={formatCurrency(resultado.perdasTotal)} />
              <StatCard label="Outros custos" value={formatCurrency(resultado.outrosCustosTotal)} />
              <StatCard label="Custo operacional total" value={formatCurrency(resultado.custoOperacionalTotal)} />
              <StatCard label="Receita por cabeça" value={resultado.receitaPorCabeca !== undefined ? formatCurrency(resultado.receitaPorCabeca) : '-'} />
              <StatCard label="Custo por cabeça" value={resultado.custoPorCabeca !== undefined ? formatCurrency(resultado.custoPorCabeca) : '-'} />
              <StatCard label="Lucro por cabeça" value={resultado.lucroPorCabeca !== undefined ? formatCurrency(resultado.lucroPorCabeca) : '-'} />
              <StatCard label="Receita por lote" value={resultado.receitaPorLote !== undefined ? formatCurrency(resultado.receitaPorLote) : '-'} />
              <StatCard label="Custo por lote" value={resultado.custoPorLote !== undefined ? formatCurrency(resultado.custoPorLote) : '-'} />
              <StatCard label="Lucro por lote" value={resultado.lucroPorLote !== undefined ? formatCurrency(resultado.lucroPorLote) : '-'} />
              <StatCard label="Receita mensal média" value={formatCurrency(resultado.receitaMensalMedia)} />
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