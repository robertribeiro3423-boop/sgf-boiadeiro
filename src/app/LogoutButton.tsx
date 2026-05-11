'use client';

import { createClient } from '@/lib/supabase/client';

export default function LogoutButton() {
  const supabase = createClient();

  const sair = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <button
      type="button"
      onClick={sair}
      className="rounded-2xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-lg"
    >
      Sair
    </button>
  );
}