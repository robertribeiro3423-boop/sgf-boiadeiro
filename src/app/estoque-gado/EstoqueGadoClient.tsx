'use client';

import VoltarButton from '@/components/VoltarButton';
import { useState, type ChangeEvent } from 'react';
import { calcularEstoqueGado } from '@/modules/boiadeiro/calculations/estoqueGado';
import type {
  EstoqueGadoInput,
  EstoqueGadoOutput,
  EstoqueGadoCategoriaInput,
} from '@/modules/boiadeiro/types/boi.types';
import {
  formatCurrency,
  formatNumber,
} from '@/modules/boiadeiro/utils/formatCurrency';

type CategoriaFormState = {
  categoria: string;
  quantidade: string;
  pesoMedioKg: string;
  valorKg: string;
  dataUltimaDosagem: string;
  diasRecomendadosReforco: string;
  observacao: string;
};

type FormState = CategoriaFormState[];

const initialState: FormState = [
  {
    categoria: 'Terneiros',
    quantidade: '25',
    pesoMedioKg: '180',
    valorKg: '12.50',
    dataUltimaDosagem: '',
    diasRecomendadosReforco: '30',
    observacao: 'Lote inicial.',
  },
  {
    categoria: 'Terneiras',
    quantidade: '20',
    pesoMedioKg: '170',
    valorKg: '12.30',
    dataUltimaDosagem: '',
    diasRecomendadosReforco: '30',
    observacao: '',
  },
  {
    categoria: 'Vacas',
    quantidade: '15',
    pesoMedioKg: '450',
    valorKg: '10.80',
    dataUltimaDosagem: '',
    diasRecomendadosReforco: '45',
    observacao: '',
  },
  {
    categoria: 'Bois',
    quantidade: '30',
    pesoMedioKg: '480',
    valorKg: '11.40',
    dataUltimaDosagem: '',
    diasRecomendadosReforco: '45',
    observacao: '',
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

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-700">{label}</span>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="min-h-[88px] w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none focus:border-emerald-500"
      />
    </label>
  );
}

export default function EstoqueGadoClient() {
  const [form, setForm] = useState<FormState>(initialState);
  const [resultado, setResultado] = useState<EstoqueGadoOutput | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const handler =
    (index: number, field: keyof CategoriaFormState) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) =>
        prev.map((item, i) => (i === index ? { ...item, [field]: e.target.value } : item))
      );
    };

  const handlerText =
    (index: number, field: keyof CategoriaFormState) =>
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      setForm((prev) =>
        prev.map((item, i) => (i === index ? { ...item, [field]: e.target.value } : item))
      );
    };

  const adicionarCategoria = () => {
    setForm((prev) => [
      ...prev,
      {
        categoria: '',
        quantidade: '',
        pesoMedioKg: '',
        valorKg: '',
        dataUltimaDosagem: '',
        diasRecomendadosReforco: '',
        observacao: '',
      },
    ]);
  };

  const removerCategoria = (index: number) => {
    setForm((prev) => prev.filter((_, i) => i !== index));
  };

  const calcular = () => {
    setErro(null);

    try {
      const categorias: EstoqueGadoCategoriaInput[] = form
        .filter(
          (item) =>
            item.categoria.trim() ||
            item.quantidade.trim() ||
            item.pesoMedioKg.trim() ||
            item.valorKg.trim() ||
            item.dataUltimaDosagem.trim() ||
            item.diasRecomendadosReforco.trim() ||
            item.observacao.trim()
        )
        .map((item) => ({
          categoria: item.categoria,
          quantidade: toRequiredNumber(item.quantidade, 'Quantidade'),
          pesoMedioKg: toRequiredNumber(item.pesoMedioKg, 'Peso médio'),
          valorKg: toNumber(item.valorKg),
          dataUltimaDosagem: item.dataUltimaDosagem || undefined,
          diasRecomendadosReforco: toNumber(item.diasRecomendadosReforco),
          observacao: item.observacao || undefined,
        }));

      const input: EstoqueGadoInput = { categorias };
      const res = calcularEstoqueGado(input);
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
          <h1 className="text-3xl font-bold">Estoque de Gado</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Controle o estoque por categoria, peso médio, valor estimado, observações e dosagem.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="xl:col-span-2 space-y-6">
            {form.map((item, index) => (
              <div key={index} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {item.categoria || `Categoria ${index + 1}`}
                    </h2>
                    <p className="text-sm text-zinc-500">Cadastro da categoria do estoque</p>
                  </div>

                  {form.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removerCategoria(index)}
                      className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                      Remover
                    </button>
                  ) : null}
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <Field
                    label="Categoria"
                    value={item.categoria}
                    onChange={handler(index, 'categoria')}
                    placeholder="Ex: Terneiros"
                  />
                  <Field
                    label="Quantidade"
                    value={item.quantidade}
                    onChange={handler(index, 'quantidade')}
                  />
                  <Field
                    label="Peso médio (kg)"
                    value={item.pesoMedioKg}
                    onChange={handler(index, 'pesoMedioKg')}
                  />
                  <Field
                    label="Valor por kg (R$)"
                    value={item.valorKg}
                    onChange={handler(index, 'valorKg')}
                    placeholder="Opcional"
                  />
                  <Field
                    label="Data da última dosagem"
                    value={item.dataUltimaDosagem}
                    onChange={handler(index, 'dataUltimaDosagem')}
                    placeholder="AAAA-MM-DD"
                  />
                  <Field
                    label="Dias recomendados para reforço"
                    value={item.diasRecomendadosReforco}
                    onChange={handler(index, 'diasRecomendadosReforco')}
                    placeholder="Opcional"
                  />
                </div>

                <div className="mt-4">
                  <TextArea
                    label="Observação"
                    value={item.observacao}
                    onChange={handlerText(index, 'observacao')}
                    placeholder="Comentário sobre o lote, manejo, dosagem, observações..."
                  />
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={adicionarCategoria}
                className="rounded-xl border border-zinc-300 px-5 py-3 font-semibold text-zinc-700 hover:bg-zinc-100"
              >
                Adicionar categoria
              </button>

              <button
                type="button"
                onClick={calcular}
                className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                Calcular estoque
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
            <h2 className="text-lg font-semibold">Resumo</h2>

            {!resultado ? (
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-500">
                Clique em <strong>Calcular estoque</strong> para ver o resumo.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <StatCard label="Cabeças totais" value={String(resultado.totalCabecas)} />
                <StatCard label="Peso total" value={`${formatNumber(resultado.totalPesoKg)} kg`} />
                <StatCard label="Valor total" value={formatCurrency(resultado.totalValor)} />
                <StatCard
                  label="Peso médio geral"
                  value={`${formatNumber(resultado.pesoMedioGeralKg)} kg`}
                />
                <StatCard
                  label="Valor médio por cabeça"
                  value={formatCurrency(resultado.valorMedioPorCabeca)}
                />
                <StatCard
                  label="Valor médio por kg"
                  value={formatCurrency(resultado.valorMedioPorKg)}
                />
                <StatCard label="Situação" value={resultado.situacao} />
              </div>
            )}
          </aside>
        </div>

        {resultado ? (
          <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Detalhamento por categoria</h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {resultado.categorias.map((cat, index) => (
                <div key={`${cat.categoria}-${index}`} className="rounded-2xl border border-zinc-200 p-4">
                  <h3 className="text-base font-semibold">{cat.categoria}</h3>
                  <div className="mt-3 grid gap-2 text-sm text-zinc-700">
                    <p>Quantidade: {cat.quantidade}</p>
                    <p>Peso médio: {formatNumber(cat.pesoMedioKg)} kg</p>
                    <p>Peso total: {formatNumber(cat.pesoTotalKg)} kg</p>
                    <p>Valor por kg: {formatCurrency(cat.valorKg)}</p>
                    <p>Valor total: {formatCurrency(cat.valorTotal)}</p>
                    <p>
                      Última dosagem:{' '}
                      {cat.dataUltimaDosagem ? cat.dataUltimaDosagem : '-'}
                    </p>
                    <p>
                      Dias desde dosagem:{' '}
                      {cat.diasDesdeUltimaDosagem !== undefined
                        ? String(cat.diasDesdeUltimaDosagem)
                        : '-'}
                    </p>
                    <p>Status manejo: {cat.statusDosagem || '-'}</p>
                    <p>Observação: {cat.observacao || '-'}</p>
                  </div>
                </div>
              ))}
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