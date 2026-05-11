'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import LogoutButton from './LogoutButton';

type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: string;
  active: boolean;
  organization_id: string | null;
};

export default function AdminClient() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const carregar = async () => {
      const { data: sessionData } = await supabase.auth.getSession();

      if (!sessionData.session) {
        router.replace('/login');
        return;
      }

      const user = sessionData.session.user;
      setEmail(user.email ?? null);

      const { data } = await supabase
        .from('profiles')
        .select('id, full_name, email, role, active, organization_id')
        .eq('id', user.id)
        .single();

      setProfile(data ?? null);
      setLoading(false);
    };

    carregar();
  }, [router, supabase]);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            Carregando central...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Central Administrativa</h1>
            <p className="mt-2 text-sm text-zinc-600">
              Controle de acesso, usuários, consultorias e planos.
            </p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">Email</p>
            <p className="mt-2 text-lg font-semibold">{email ?? '-'}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">Nome</p>
            <p className="mt-2 text-lg font-semibold">{profile?.full_name ?? '-'}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">Perfil</p>
            <p className="mt-2 text-lg font-semibold">{profile?.role ?? '-'}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-zinc-500">Ativo</p>
            <p className="mt-2 text-lg font-semibold">
              {profile?.active ? 'Sim' : 'Não'}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Próximo passo</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Aqui vamos colocar a lista de consultorias, usuários, trial, pagamento e bloqueio.
          </p>
        </div>
      </div>
    </main>
  );
}