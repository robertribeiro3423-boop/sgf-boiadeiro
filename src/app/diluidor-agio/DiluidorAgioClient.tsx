'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularDiluidorAgio } from '@/modules/boiadeiro/calculations/diluidorAgio';
import type {
  DiluidorAgioInput,
  DiluidorAgioOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  quantidadeCabecas: string;
  pesoCompraMedioKg: string;
  pesoVendaMedioKg: string;
  ganhoMedioDiarioKg: string;
  diasNoSistema: string;
  precoReferenciaPorCabeca: string;
  precoPagoPorCabeca: string;
  precoVendaArroba: string;
};

const initialState: FormState = {
  quantidadeCabecas: '50',
  pesoCompraMedioKg: '300',
  pesoVendaMedioKg: '',
  ganhoMedioDiarioKg: '1.2',
  diasNoSistema: '120',
  precoReferenciaPorCabeca: '4500',
  precoPagoPorCabeca: '4800',
  precoVendaArroba: '240',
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

export default function DiluidorAgioClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<DiluidorAgioOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: DiluidorAgioInput = {
        quantidadeCabecas: toRequiredNumber(form.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoCompraMedioKg: toRequiredNumber(form.pesoCompraMedioKg, 'Peso de compra médio'),
        pesoVendaMedioKg: toNumber(form.pesoVendaMedioKg),
        ganhoMedioDiarioKg: toNumber(form.ganhoMedioDiarioKg),
        diasNoSistema: toNumber(form.diasNoSistema),
        precoReferenciaPorCabeca: toRequiredNumber(
          form.precoReferenciaPorCabeca,
          'Preço de referência por cabeça'
        ),
        precoPagoPorCabeca: toRequiredNumber(
          form.precoPagoPorCabeca,
          'Preço pago por cabeça'
        ),
        precoVendaArroba: toRequiredNumber(form.precoVendaArroba, 'Preço da arroba'),
      };

      const res = calcularDiluidorAgio(input);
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
          <h1 className="text-3xl font-bold">Diluidor de Ágio</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Veja quanto o ágio pago na compra pesa no resultado final do lote.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados da compra</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Quantidade de cabeças"
                value={form.quantidadeCabecas}
                onChange={handler('quantidadeCabecas')}
              />
              <Field
                label="Peso de compra médio (kg)"
                value={form.pesoCompraMedioKg}
                onChange={handler('pesoCompraMedioKg')}
              />
              <Field
                label="Peso de venda médio (kg)"
                value={form.pesoVendaMedioKg}
                onChange={handler('pesoVendaMedioKg')}
                placeholder="Opcional"
              />
              <Field
                label="Ganho médio diário (kg/dia)"
                value={form.ganhoMedioDiarioKg}
                onChange={handler('ganhoMedioDiarioKg')}
                placeholder="Opcional"
              />
              <Field
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handler('diasNoSistema')}
                placeholder="Opcional"
              />
              <Field
                label="Preço venda arroba (R$)"
                value={form.precoVendaArroba}
                onChange={handler('precoVendaArroba')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Preço da compra</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Preço de referência por cabeça (R$)"
                value={form.precoReferenciaPorCabeca}
                onChange={handler('precoReferenciaPorCabeca')}
              />
              <Field
                label="Preço pago por cabeça (R$)"
                value={form.precoPagoPorCabeca}
                onChange={handler('precoPagoPorCabeca')}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular ágio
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
                Clique em <strong>Calcular ágio</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Ágio por cabeça"
                  value={formatCurrency(resultado.agioPorCabeca)}
                />
                <StatCard
                  label="Ágio total"
                  value={formatCurrency(resultado.agioTotal)}
                />
                <StatCard
                  label="Ágio por arroba comprada"
                  value={formatCurrency(resultado.agioPorArrobaComprada)}
                />
                <StatCard
                  label="Ágio diluído por arroba produzida"
                  value={formatCurrency(resultado.agioDiluidoPorArrobaProduzida)}
                />
                <StatCard
                  label="Ágio diluído por arroba vendida"
                  value={formatCurrency(resultado.agioDiluidoPorArrobaVendida)}
                />
                <StatCard
  label="Ágio a cobrir com venda"
  value={`${formatNumber(resultado.arrobasNecessariasParaCobrirAgio)} @`}
  sub="Em arrobas equivalentes"
/>
                <StatCard
                  label="Impacto no preço de compra"
                  value={formatPercent(resultado.impactoPercentualNoPrecoCompra)}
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
                label="Peso de compra médio"
                value={`${formatNumber(resultado.pesoCompraMedioKg)} kg`}
              />
              <StatCard
                label="Peso de venda médio"
                value={`${formatNumber(resultado.pesoVendaMedioKg)} kg`}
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
                label="Arrobas de ganho"
                value={`${formatNumber(resultado.ganhoTotalArrobas)} @`}
              />
              <StatCard
                label="Ágio por cabeça"
                value={formatCurrency(resultado.agioPorCabeca)}
              />
              <StatCard
                label="Kg necessários para cobrir ágio"
                value={`${formatNumber(resultado.kgNecessariosParaCobrirAgio)} kg`}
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