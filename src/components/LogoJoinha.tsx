export default function LogoJoinha({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/20">
        <span className="text-2xl leading-none">👍</span>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
          SGF
        </p>
        <p className="text-xl font-bold text-zinc-900">Boiadeiro</p>
      </div>
    </div>
  );
}