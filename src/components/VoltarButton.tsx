import Link from 'next/link';

export default function VoltarButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
    >
      <span aria-hidden>←</span>
      Voltar
    </Link>
  );
}