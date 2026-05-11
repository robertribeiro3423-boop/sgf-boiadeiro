'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularFechamentoLote } from '@/modules/boiadeiro/calculations/fechamentoLote';
import type {
  FechamentoLoteInput,
  FechamentoLoteOutput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type FormState = {
  loteNome: string;

  quantidadeInicialCabecas: string;
  quantidadeMortaCabecas: string;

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
  outrosCustosTotal: string;
};

const initialState: FormState = {
  loteNome: 'Lote 01',

  quantidadeInicialCabecas: '50',
  quantidadeMortaCabecas: '1',

  pesoInicialMedioKg: '300',
  pesoFinalMedioKg: '444',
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
  outrosCustosTotal: '400',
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

export default function FechamentoLoteClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<FechamentoLoteOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (field: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const calcular = () => {
    setErro(null);

    try {
      const input: FechamentoLoteInput = {
        loteNome: form.loteNome,

        quantidadeInicialCabecas: toRequiredNumber(
          form.quantidadeInicialCabecas,
          'Quantidade inicial de cabeças'
        ),
        quantidadeMortaCabecas: toNumber(form.quantidadeMortaCabecas),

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
        outrosCustosTotal: toNumber(form.outrosCustosTotal),
      };

      const res = calcularFechamentoLote(input);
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
          <h1 className="text-3xl font-bold">Fechamento de Lote</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Feche a operação do lote e veja o resultado final do ciclo.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold">Dados do lote</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Field
                label="Nome do lote"
                value={form.loteNome}
                onChange={handler('loteNome')}
              />
              <Field
                label="Quantidade inicial de cabeças"
                value={form.quantidadeInicialCabecas}
                onChange={handler('quantidadeInicialCabecas')}
              />
              <Field
                label="Quantidade morta"
                value={form.quantidadeMortaCabecas}
                onChange={handler('quantidadeMortaCabecas')}
              />
              <Field
                label="Preço da arroba (R$)"
                value={form.precoVendaArroba}
                onChange={handler('precoVendaArroba')}
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Pesos e tempo</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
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
              <Field
                label="Dias no sistema"
                value={form.diasNoSistema}
                onChange={handler('diasNoSistema')}
                placeholder="Opcional"
              />
            </div>

            <h3 className="mt-8 text-lg font-semibold">Compra e custos</h3>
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
              <Field label="Frete entrada total (R$)" value={form.freteEntradaTotal} onChange={handler('freteEntradaTotal')} />
              <Field label="Frete saída total (R$)" value={form.freteSaidaTotal} onChange={handler('freteSaidaTotal')} />
              <Field label="Comissão total (R$)" value={form.comissaoTotal} onChange={handler('comissaoTotal')} />
              <Field label="Suplementação total (R$)" value={form.suplementacaoTotal} onChange={handler('suplementacaoTotal')} />
              <Field label="Sanidade total (R$)" value={form.sanidadeTotal} onChange={handler('sanidadeTotal')} />
              <Field label="Diária total (R$)" value={form.diariaTotal} onChange={handler('diariaTotal')} />
              <Field label="Juros total (R$)" value={form.jurosTotal} onChange={handler('jurosTotal')} />
              <Field label="Outros custos (R$)" value={form.outrosCustosTotal} onChange={handler('outrosCustosTotal')} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Fechar lote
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
                Clique em <strong>Fechar lote</strong> para ver os números.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard
                  label="Lucro líquido"
                  value={formatCurrency(resultado.lucroLiquido)}
                  sub={resultado.lucroLiquido >= 0 ? 'Lote lucrativo' : 'Lote com prejuízo'}
                />
                <StatCard
                  label="Margem"
                  value={formatPercent(resultado.margemPercentual)}
                />
                <StatCard
                  label="ROI"
                  value={formatPercent(resultado.roiPercentual)}
                />
                <StatCard
                  label="Receita bruta"
                  value={formatCurrency(resultado.receitaBruta)}
                />
                <StatCard
                  label="Custo total"
                  value={formatCurrency(resultado.custoTotal)}
                />
                <StatCard
                  label="Preço equilíbrio arroba"
                  value={formatCurrency(resultado.precoEquilibrioArroba)}
                />
                <StatCard
                  label="Situação"
                  value={resultado.situacao}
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
                label="Lote"
                value={resultado.loteNome || '-'}
              />
              <StatCard
                label="Cabeças iniciais"
                value={String(resultado.quantidadeInicialCabecas)}
              />
              <StatCard
                label="Cabeças vendidas"
                value={String(resultado.quantidadeVendidaCabecas)}
              />
              <StatCard
                label="Cabeças mortas"
                value={String(resultado.quantidadeMortaCabecas)}
              />
              <StatCard
                label="Peso inicial médio"
                value={`${formatNumber(resultado.pesoInicialMedioKg)} kg`}
              />
              <StatCard
                label="Peso final médio"
                value={`${formatNumber(resultado.pesoFinalMedioKg)} kg`}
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
                label="Arrobas produzidas"
                value={`${formatNumber(resultado.ganhoTotalArrobas)} @`}
              />
              <StatCard
                label="Custo por cabeça comprada"
                value={formatCurrency(resultado.custoPorCabecaComprada)}
              />
              <StatCard
                label="Custo por cabeça vendida"
                value={formatCurrency(resultado.custoPorCabecaVendida)}
              />
              <StatCard
                label="Lucro por cabeça vendida"
                value={formatCurrency(resultado.lucroPorCabecaVendida)}
              />
              <StatCard
                label="Lucro por arroba"
                value={formatCurrency(resultado.lucroPorArroba)}
              />
              <StatCard
                label="Compra total"
                value={formatCurrency(resultado.precoCompraTotal)}
              />
              <StatCard
                label="Preço compra/arroba"
                value={formatCurrency(resultado.precoCompraPorArroba)}
              />
              <StatCard
                label="Dias no sistema"
                value={resultado.diasNoSistema !== undefined ? String(resultado.diasNoSistema) : '-'}
              />
              <StatCard
                label="GMD"
                value={
                  resultado.gmdKgDia !== undefined
                    ? `${formatNumber(resultado.gmdKgDia)} kg/dia`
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