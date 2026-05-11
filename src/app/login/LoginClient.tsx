'use client';

import Image from 'next/image';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import LogoJoinha from '@/components/LogoJoinha';

export default function LoginClient() {
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);

  const entrar = async () => {
    setLoading(true);
    setErro(null);
    setSucesso(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErro(error.message);
      return;
    }

    window.location.href = '/';
  };

  const cadastrar = async () => {
    setLoading(true);
    setErro(null);
    setSucesso(null);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: email.split('@')[0],
        },
      },
    });

    setLoading(false);

    if (error) {
      setErro(error.message);
      return;
    }

    if (data.session) {
      window.location.href = '/';
      return;
    }

    setSucesso('Conta criada. Confirme o email para acessar o sistema.');
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Lado visual */}
        <section className="relative hidden overflow-hidden lg:block">
          <Image
            src="/images/boi-oculos.jpg"
            alt="Boi de óculos"
            fill
            priority
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/40 to-emerald-950/55" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.20),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.10),transparent_30%)]" />

          <div className="relative z-10 flex h-full flex-col justify-between p-10">
            <LogoJoinha className="text-white" />

            <div className="max-w-xl">
              <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur">
                Plataforma premium
              </p>

              <h1 className="text-5xl font-black leading-tight text-white drop-shadow-lg">
                SGF Boiadeiro
              </h1>

              <p className="mt-4 max-w-lg text-base leading-7 text-white/80">
                Gestão, cálculos e operação para boiadeiro com visual premium, login seguro
                e acesso aos módulos.
              </p>
            </div>

            <div className="grid max-w-xl gap-3 sm:grid-cols-3">
              {[
                ['Cálculos', 'Offline-friendly'],
                ['Login', 'Supabase Auth'],
                ['Visual', 'Premium SaaS'],
              ].map(([a, b]) => (
                <div
                  key={a}
                  className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                >
                  <p className="text-sm text-white/70">{a}</p>
                  <p className="mt-1 font-semibold text-white">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Card de login */}
        <section className="flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/95 p-6 text-zinc-900 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="mb-6 lg:hidden">
              <LogoJoinha />
              <p className="mt-3 text-sm text-zinc-600">
                Entre no sistema para acessar a central.
              </p>
            </div>

            <div className="hidden lg:block">
              <h2 className="text-3xl font-bold">Acesso SGF</h2>
              <p className="mt-2 text-sm text-zinc-600">
                Entre no sistema para acessar a central administrativa.
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-700">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                  type="email"
                  placeholder="voce@empresa.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-700">Senha</span>

                <div className="relative">
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 pr-24 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
                  >
                    {showPassword ? 'Ocultar' : 'Mostrar'}
                  </button>
                </div>
              </label>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={entrar}
                  disabled={loading}
                  className="rounded-2xl bg-emerald-600 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25 disabled:opacity-60"
                >
                  Entrar
                </button>

                <button
                  type="button"
                  onClick={cadastrar}
                  disabled={loading}
                  className="rounded-2xl border border-zinc-300 bg-white px-5 py-3 font-semibold text-zinc-700 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-lg disabled:opacity-60"
                >
                  Criar conta
                </button>
              </div>

              {erro ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {erro}
                </div>
              ) : null}

              {sucesso ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                  {sucesso}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}