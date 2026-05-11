import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import LogoutButton from './LogoutButton';
import LogoJoinha from '@/components/LogoJoinha';

type ItemSecao = {
  href: string;
  label: string;
  cor: string;
};

type Secao = {
  titulo: string;
  descricao: string;
  itens: ItemSecao[];
};

const secoes: Secao[] = [
  {
    titulo: 'Operações',
    descricao: 'Ferramentas de compra, venda e fechamento.',
    itens: [
      { href: '/simulador-resultados', label: 'Simulador de Resultados', cor: 'bg-emerald-600 hover:bg-emerald-700' },
      { href: '/diluidor-agio', label: 'Diluidor de Ágio', cor: 'bg-blue-600 hover:bg-blue-700' },
      { href: '/simulador-compra', label: 'Simulador de Compra', cor: 'bg-orange-600 hover:bg-orange-700' },
      { href: '/fechamento-lote', label: 'Fechamento de Lote', cor: 'bg-slate-600 hover:bg-slate-700' },
    ],
  },
  {
    titulo: 'Produção',
    descricao: 'Cálculos zootécnicos e operacionais.',
    itens: [
      { href: '/calculo-suplementacao', label: 'Cálculo de Suplementação', cor: 'bg-amber-600 hover:bg-amber-700' },
      { href: '/taxa-lotacao', label: 'Taxa de Lotação', cor: 'bg-purple-600 hover:bg-purple-700' },
      { href: '/calculo-diaria', label: 'Cálculo da Diária', cor: 'bg-fuchsia-600 hover:bg-fuchsia-700' },
      { href: '/custo-producao', label: 'Custo de Produção', cor: 'bg-lime-600 hover:bg-lime-700' },
    ],
  },
  {
    titulo: 'Financeiro',
    descricao: 'Resultado, equilíbrio e apuração.',
    itens: [
      { href: '/apuracao-anual', label: 'Apuração Anual', cor: 'bg-cyan-600 hover:bg-cyan-700' },
      { href: '/ponto-equilibrio', label: 'Ponto de Equilíbrio', cor: 'bg-rose-600 hover:bg-rose-700' },
      { href: '/funrural', label: 'Funrural 1,5%', cor: 'bg-amber-600 hover:bg-amber-700' },
    ],
  },
  {
    titulo: 'Gestão',
    descricao: 'Controle de estoque e administração.',
    itens: [
      { href: '/estoque-gado', label: 'Estoque de Gado', cor: 'bg-teal-600 hover:bg-teal-700' },
      { href: '/admin', label: 'Central Administrativa', cor: 'bg-zinc-800 hover:bg-zinc-900' },
    ],
  },
];

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-[#f4f5f2] px-6 py-8 text-zinc-900">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <LogoJoinha />
            <p className="mt-3 max-w-2xl text-sm text-zinc-600">
              Sistema de gestão e matemática do boi. Acesse suas ferramentas por categoria.
            </p>
          </div>

          <LogoutButton />
        </div>

        {/* Hero premium */}
        <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-10">
              <p className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Dashboard premium
              </p>

              <h1 className="mt-4 text-4xl font-black leading-tight text-zinc-900 md:text-5xl">
                SGF - Boiadeiro
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600">
                Um painel moderno para operar seus cálculos, finanças e gestão com visual premium,
                navegação simples e acesso rápido aos módulos.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/simulador-resultados"
                  className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-lg"
                >
                  Abrir painel
                </Link>

                <Link
                  href="/admin"
                  className="rounded-2xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-lg"
                >
                  Central Administrativa
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ['12', 'módulos'],
                  ['Supabase', 'login + banco'],
                  ['Premium', 'motion leve'],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
                  >
                    <p className="text-2xl font-black text-zinc-900">{value}</p>
                    <p className="mt-1 text-sm text-zinc-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[320px] lg:min-h-full">
              <Image
                src="/images/boi-milionario.png"
                alt="Boi milionário"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/20 to-black/10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%)]" />

              <div className="absolute bottom-4 left-4 right-4 rounded-3xl border border-white/15 bg-black/30 p-4 text-white backdrop-blur-md">
                <p className="text-sm text-white/70">Identidade visual</p>
                <p className="mt-1 font-semibold">Movimento suave, brilho leve e aparência premium.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categorias */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {secoes.map((secao) => (
            <section
              key={secao.titulo}
              className="group rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{secao.titulo}</h2>
                  <p className="mt-1 text-sm text-zinc-500">{secao.descricao}</p>
                </div>

                <div className="rounded-2xl bg-emerald-500/10 p-3 text-emerald-700 transition duration-300 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white">
                  +
                </div>
              </div>

              <div className="space-y-3">
                {secao.itens.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group/button inline-flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${item.cor}`}
                  >
                    <span>{item.label}</span>
                    <span className="transition group-hover/button:translate-x-1">→</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}