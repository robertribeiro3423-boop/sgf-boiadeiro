'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularSimuladorCompra } from '@/modules/boiadeiro/calculations/simuladorCompra';
import type {
  SimuladorCompraInput,
  SimuladorCompraOutput,
  SimuladorCompraOfertaInput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
  formatPercent,
} from '@/modules/boiadeiro/utils/formatCurrency';

type OfertaFormState = {
  nomeOferta: string;
  fornecedor: string;
  quantidadeCabecas: string;
  pesoCompraMedioKg: string;
  pesoFinalMedioKg: string;
  ganhoMedioDiarioKg: string;
  diasNoSistema: string;
  precoCompraPorCabeca: string;
  precoVendaArroba: string;
  freteTotal: string;
  comissaoTotal: string;
  suplementacaoTotal: string;
  sanidadeTotal: string;
  diariaTotal: string;
  jurosTotal: string;
  outrosCustosTotal: string;
  mortalidadeCabecas: string;
};

type FormState = OfertaFormState[];

const initialState: FormState = [
  {
    nomeOferta: 'Oferta 1',
    fornecedor: 'Fornecedor A',
    quantidadeCabecas: '50',
    pesoCompraMedioKg: '300',
    pesoFinalMedioKg: '',
    ganhoMedioDiarioKg: '1.2',
    diasNoSistema: '120',
    precoCompraPorCabeca: '4800',
    precoVendaArroba: '240',
    freteTotal: '1500',
    comissaoTotal: '800',
    suplementacaoTotal: '5000',
    sanidadeTotal: '600',
    diariaTotal: '3000',
    jurosTotal: '1000',
    outrosCustosTotal: '400',
    mortalidadeCabecas: '1',
  },
  {
    nomeOferta: 'Oferta 2',
    fornecedor: 'Fornecedor B',
    quantidadeCabecas: '50',
    pesoCompraMedioKg: '290',
    pesoFinalMedioKg: '',
    ganhoMedioDiarioKg: '1.15',
    diasNoSistema: '120',
    precoCompraPorCabeca: '4700',
    precoVendaArroba: '240',
    freteTotal: '1800',
    comissaoTotal: '700',
    suplementacaoTotal: '4800',
    sanidadeTotal: '600',
    diariaTotal: '2900',
    jurosTotal: '900',
    outrosCustosTotal: '500',
    mortalidadeCabecas: '0',
  },
  {
    nomeOferta: 'Oferta 3',
    fornecedor: 'Fornecedor C',
    quantidadeCabecas: '50',
    pesoCompraMedioKg: '310',
    pesoFinalMedioKg: '',
    ganhoMedioDiarioKg: '1.18',
    diasNoSistema: '120',
    precoCompraPorCabeca: '4950',
    precoVendaArroba: '240',
    freteTotal: '1300',
    comissaoTotal: '750',
    suplementacaoTotal: '5200',
    sanidadeTotal: '650',
    diariaTotal: '3100',
    jurosTotal: '1100',
    outrosCustosTotal: '450',
    mortalidadeCabecas: '1',
  },
];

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

function OfferCard({
  index,
  form,
  onChange,
}: {
  index: number;
  form: OfertaFormState;
  onChange: (field: keyof OfertaFormState) => (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">{form.nomeOferta}</h3>
      <p className="mt-1 text-sm text-zinc-500">{form.fornecedor}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label="Nome da oferta" value={form.nomeOferta} onChange={onChange('nomeOferta')} />
        <Field label="Fornecedor" value={form.fornecedor} onChange={onChange('fornecedor')} />
        <Field label="Quantidade de cabeças" value={form.quantidadeCabecas} onChange={onChange('quantidadeCabecas')} />
        <Field label="Peso compra médio (kg)" value={form.pesoCompraMedioKg} onChange={onChange('pesoCompraMedioKg')} />
        <Field label="Peso final médio (kg)" value={form.pesoFinalMedioKg} onChange={onChange('pesoFinalMedioKg')} placeholder="Opcional" />
        <Field label="Ganho médio diário (kg/dia)" value={form.ganhoMedioDiarioKg} onChange={onChange('ganhoMedioDiarioKg')} />
        <Field label="Dias no sistema" value={form.diasNoSistema} onChange={onChange('diasNoSistema')} />
        <Field label="Preço compra por cabeça (R$)" value={form.precoCompraPorCabeca} onChange={onChange('precoCompraPorCabeca')} />
        <Field label="Preço venda arroba (R$)" value={form.precoVendaArroba} onChange={onChange('precoVendaArroba')} />
        <Field label="Frete total (R$)" value={form.freteTotal} onChange={onChange('freteTotal')} />
        <Field label="Comissão total (R$)" value={form.comissaoTotal} onChange={onChange('comissaoTotal')} />
        <Field label="Suplementação total (R$)" value={form.suplementacaoTotal} onChange={onChange('suplementacaoTotal')} />
        <Field label="Sanidade total (R$)" value={form.sanidadeTotal} onChange={onChange('sanidadeTotal')} />
        <Field label="Diária total (R$)" value={form.diariaTotal} onChange={onChange('diariaTotal')} />
        <Field label="Juros total (R$)" value={form.jurosTotal} onChange={onChange('jurosTotal')} />
        <Field label="Outros custos total (R$)" value={form.outrosCustosTotal} onChange={onChange('outrosCustosTotal')} />
        <Field label="Mortalidade (cabeças)" value={form.mortalidadeCabecas} onChange={onChange('mortalidadeCabecas')} />
      </div>
    </section>
  );
}

export default function SimuladorCompraClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<SimuladorCompraOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (offerIndex: number, field: keyof OfertaFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) =>
        prev.map((item, idx) =>
          idx === offerIndex ? { ...item, [field]: e.target.value } : item
        )
      );
    };

  const calcular = () => {
    setErro(null);

    try {
      const ofertas: SimuladorCompraOfertaInput[] = form.map((offer) => ({
        nomeOferta: offer.nomeOferta,
        fornecedor: offer.fornecedor,
        quantidadeCabecas: toRequiredNumber(offer.quantidadeCabecas, 'Quantidade de cabeças'),
        pesoCompraMedioKg: toRequiredNumber(offer.pesoCompraMedioKg, 'Peso compra médio'),
        pesoFinalMedioKg: toNumber(offer.pesoFinalMedioKg),
        ganhoMedioDiarioKg: toNumber(offer.ganhoMedioDiarioKg),
        diasNoSistema: toNumber(offer.diasNoSistema),
        precoCompraPorCabeca: toRequiredNumber(
          offer.precoCompraPorCabeca,
          'Preço de compra por cabeça'
        ),
        precoVendaArroba: toRequiredNumber(
          offer.precoVendaArroba,
          'Preço de venda da arroba'
        ),
        freteTotal: toNumber(offer.freteTotal),
        comissaoTotal: toNumber(offer.comissaoTotal),
        suplementacaoTotal: toNumber(offer.suplementacaoTotal),
        sanidadeTotal: toNumber(offer.sanidadeTotal),
        diariaTotal: toNumber(offer.diariaTotal),
        jurosTotal: toNumber(offer.jurosTotal),
        outrosCustosTotal: toNumber(offer.outrosCustosTotal),
        mortalidadeCabecas: toNumber(offer.mortalidadeCabecas),
      }));

      const input: SimuladorCompraInput = { ofertas };
      const res = calcularSimuladorCompra(input);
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
          <h1 className="text-3xl font-bold">Simulador de Compra</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Compare várias ofertas e descubra qual lote tem melhor retorno.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="xl:col-span-2 space-y-6">
            {form.map((offer, index) => (
              <OfferCard
                key={index}
                index={index}
                form={offer}
                onChange={(field) => handler(index, field)}
              />
            ))}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Comparar ofertas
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
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {erro}
              </div>
            ) : null}
          </section>

          <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Resultado</h2>

            {!resultado ? (
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-500">
                Clique em <strong>Comparar ofertas</strong> para ver o ranking.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {resultado.melhorOferta ? (
                  <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4">
                    <p className="text-sm font-semibold text-emerald-900">
                      Melhor oferta
                    </p>
                    <p className="mt-1 text-lg font-bold text-emerald-950">
                      {resultado.melhorOferta.nomeOferta}
                    </p>
                    <p className="text-sm text-emerald-900">
                      Lucro: {formatCurrency(resultado.melhorOferta.lucroLiquido)}
                    </p>
                    <p className="text-sm text-emerald-900">
                      ROI: {formatPercent(resultado.melhorOferta.roiPercentual)}
                    </p>
                  </div>
                ) : null}

                <div className="space-y-3">
                  {resultado.ranking.map((offer) => (
                    <div
                      key={`${offer.indice}-${offer.nomeOferta}`}
                      className={`rounded-2xl border p-4 ${
                        offer.posicaoRanking === 1
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-zinc-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-zinc-900 px-2 py-1 text-xs font-semibold text-white">
                          #{offer.posicaoRanking}
                        </span>
                        <span className="text-sm text-zinc-500">{offer.fornecedor}</span>
                      </div>

                      <p className="mt-2 font-semibold text-zinc-900">{offer.nomeOferta}</p>
                      <p className="mt-1 text-sm text-zinc-700">
                        Lucro: {formatCurrency(offer.lucroLiquido)}
                      </p>
                      <p className="text-sm text-zinc-700">
                        Margem: {formatPercent(offer.margemPercentual)}
                      </p>
                      <p className="text-sm text-zinc-700">
                        ROI: {formatPercent(offer.roiPercentual)}
                      </p>
                      <p className="text-sm text-zinc-700">
                        Custo/arroba: {formatCurrency(offer.custoPorArroba)}
                      </p>
                      <p className="text-sm text-zinc-700">{offer.situacao}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {resultado ? (
          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhamento das ofertas</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {resultado.ofertas.map((offer) => (
                <div
                  key={`det-${offer.indice}-${offer.nomeOferta}`}
                  className="rounded-2xl border border-zinc-200 p-4"
                >
                  <h3 className="text-base font-semibold">{offer.nomeOferta}</h3>
                  <p className="text-sm text-zinc-500">{offer.fornecedor}</p>

                  <div className="mt-3 grid gap-2 text-sm text-zinc-700">
                    <p>Lucro: {formatCurrency(offer.lucroLiquido)}</p>
                    <p>Margem: {formatPercent(offer.margemPercentual)}</p>
                    <p>ROI: {formatPercent(offer.roiPercentual)}</p>
                    <p>Custo total: {formatCurrency(offer.custoTotal)}</p>
                    <p>Receita bruta: {formatCurrency(offer.receitaBruta)}</p>
                    <p>Custo/arroba: {formatCurrency(offer.custoPorArroba)}</p>
                    <p>Preço compra/arroba: {formatCurrency(offer.precoCompraPorArroba)}</p>
                    <p>Arrobas vendidas: {formatNumber(offer.arrobasVendidas)} @</p>
                    <p>{offer.situacao}</p>
                  </div>

                  {offer.alertas.length > 0 ? (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                      <p className="font-semibold">Alertas</p>
                      <ul className="mt-2 list-disc pl-5">
                        {offer.alertas.map((alerta, idx) => (
                          <li key={idx}>{alerta}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}