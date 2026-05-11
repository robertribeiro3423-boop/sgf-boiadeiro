import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function PainelPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-zinc-900">SGF - Boiadeiro</h1>
        <p className="mt-3 text-zinc-600">
          Sistema de gestão e matemática do boi.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/simulador-resultados"
            className="inline-flex rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            Abrir Simulador de Resultados
          </Link>

          <Link
            href="/diluidor-agio"
            className="inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Abrir Diluidor de Ágio
          </Link>

          <Link
            href="/calculo-suplementacao"
            className="inline-flex rounded-xl bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700"
          >
            Abrir Cálculo de Suplementação
          </Link>

          <Link
            href="/taxa-lotacao"
            className="inline-flex rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
          >
            Abrir Taxa de Lotação
          </Link>

          <Link
            href="/calculo-diaria"
            className="inline-flex rounded-xl bg-fuchsia-600 px-5 py-3 font-semibold text-white hover:bg-fuchsia-700"
          >
            Abrir Cálculo da Diária
          </Link>

          <Link
            href="/apuracao-anual"
            className="inline-flex rounded-xl bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-700"
          >
            Abrir Apuração Anual
          </Link>

          <Link
            href="/ponto-equilibrio"
            className="inline-flex rounded-xl bg-rose-600 px-5 py-3 font-semibold text-white hover:bg-rose-700"
          >
            Abrir Ponto de Equilíbrio
          </Link>

          <Link
            href="/custo-producao"
            className="inline-flex rounded-xl bg-lime-600 px-5 py-3 font-semibold text-white hover:bg-lime-700"
          >
            Abrir Custo de Produção
          </Link>

          <Link
            href="/simulador-compra"
            className="inline-flex rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"
          >
            Abrir Simulador de Compra
          </Link>

          <Link
            href="/fechamento-lote"
            className="inline-flex rounded-xl bg-slate-600 px-5 py-3 font-semibold text-white hover:bg-slate-700"
          >
            Abrir Fechamento de Lote
          </Link>

          <Link
            href="/estoque-gado"
            className="inline-flex rounded-xl bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
          >
            Abrir Estoque de Gado
          </Link>

          <Link
            href="/funrural"
            className="inline-flex rounded-xl bg-amber-600 px-5 py-3 font-semibold text-white hover:bg-amber-700"
          >
            Abrir Funrural 1,5%
          </Link>

          <Link
            href="/admin"
            className="inline-flex rounded-xl bg-zinc-800 px-5 py-3 font-semibold text-white hover:bg-zinc-900"
          >
            Central Administrativa
          </Link>
        </div>
      </div>
    </main>
  );
}