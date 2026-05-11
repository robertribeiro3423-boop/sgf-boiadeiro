'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularFunrural } from '@/modules/boiadeiro/calculations/funrural';
import type { FunruralInput, FunruralOutput } from '@/modules/boiadeiro/types/boi.types';
import { formatCurrency, formatNumber } from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  quantidadeCabecas: string;
  pesoInicialMedioKg: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;
  diasNoSistema: string;
  precoVendaArroba: string;
  aplicarFunrural: boolean;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  pesoInicialMedioKg: '300',
  pesoFinalMedioKg: '',
  ganhoMedioDiarioKg: '1.2',
  diasNoSistema: '120',
  precoVendaArroba: '240',
  aplicarFunrural: true,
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
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none focus:border-emerald-500"
      />
    </label>
  );
}

export default function FunruralClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<FunruralOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handleTextChange =
    (field: Exclude<keyof FormState, 'aplicarFunrural'>) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: FunruralInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoInicialMedioKg: toRequiredNumber(form.pesoInicialMedioKg, 'Peso inicial médio'),
        pesoFinalMedioKg: toNumber(form.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
        diasNoSistema: toNumber(form.diasNoSistema),
        precoVendaArroba: toRequiredNumber(form.precoVendaArroba, 'Preço da arroba'),
        aplicarFunrural: form.aplicarFunrural,
      };

      const res = calcularFunrural(input);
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
          <h1 className="text-3xl font-bold">Funrural</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Simule o desconto de Funrural de 1,5% na venda para frigorífico.
            Se o desconto já vier descontado na folha, desmarque a opção.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="xl:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Dados da venda</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handleTextChange('quantidadeCabecas')}
              />

              <Field
                label="Peso inicial médio (kg)"
                value={form.pesoInicialMedioKg}
                onChange={handleTextChange('pesoInicialMedioKg')}
              />

              <Field
                label="Peso final médio (kg)"
                value={form.pesoFinalMedioKg}
                onChange={handleTextChange('pesoFinalMedioKg')}
                placeholder="Opcional"
              />

              <Field
                label="Ganho médio diário (kg/dia)"
                value={form.ganhoMedioDiarioKg}
                onChange={handleTextChange('ganhoMedioDiarioKg')}
                placeholder="Opcional"
              />

              <Field
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handleTextChange('diasNoSistema')}
                placeholder="Opcional"
              />

              <Field
                label="Preço da arroba (R$)"
                value={form.precoVendaArroba}
                onChange={handleTextChange('precoVendaArroba')}
              />

              <label className="flex items-center gap-3 rounded-xl border border-zinc-300 px-4 py-3 md:col-span-2">
                <input
                  type="checkbox"
                  checked={form.aplicarFunrural}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, aplicarFunrural: e.target.checked }))
                  }
                  className="h-4 w-4 accent-emerald-600"
                />
                <span className="text-sm font-medium text-zinc-700">
                  Aplicar Funrural 1,5%
                </span>
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular Funrural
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
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {erro}
              </div>
            ) : null}
          </section>

          <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Resultado</h2>

            {!resultado ? (
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-500">
                Clique em <strong>Calcular Funrural</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard label="Receita bruta" value={formatCurrency(resultado.receitaBruta)} />
                <StatCard label="Funrural total" value={formatCurrency(resultado.funruralTotal)} />
                <StatCard
                  label="Receita líquida"
                  value={formatCurrency(resultado.receitaLiquida)}
                />
                <StatCard
                  label="Funrural por cabeça"
                  value={formatCurrency(resultado.funruralPorCabeca)}
                />
                <StatCard
                  label="Funrural por arroba"
                  value={formatCurrency(resultado.funruralPorArroba)}
                />
                <StatCard
                  label="Impacto percentual"
                  value={`${formatNumber(resultado.impactoPercentual)}%`}
                />
                <StatCard
                  label="Arrobas vendidas"
                  value={`${formatNumber(resultado.arrobasVendidas)} @`}
                />
                <StatCard
                  label="Situação"
                  value={resultado.aplicarFunrural ? 'Funrural aplicado' : 'Funrural não aplicado'}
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
                label="Peso inicial total"
                value={`${formatNumber(resultado.pesoInicialTotalKg)} kg`}
              />
              <StatCard
                label="Peso final total"
                value={`${formatNumber(resultado.pesoFinalTotalKg)} kg`}
              />
              <StatCard
                label="Ganho por cabeça"
                value={`${formatNumber(resultado.ganhoPorCabecaKg)} kg`}
              />
              <StatCard
                label="Ganho total"
                value={`${formatNumber(resultado.ganhoTotalKg)} kg`}
              />
              <StatCard
                label="Percentual do Funrural"
                value={`${formatNumber(resultado.percentualFunrural)}%`}
              />
              <StatCard
                label="Peso final médio"
                value={`${formatNumber(resultado.pesoFinalMedioKg)} kg`}
              />
              <StatCard
                label="Peso inicial médio"
                value={`${formatNumber(resultado.pesoInicialMedioKg)} kg`}
              />
              <StatCard
                label="Receita líquida"
                value={formatCurrency(resultado.receitaLiquida)}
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