"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useSession } from "@/lib/auth/useSession";

export default function AuthButton() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const { user, loading } = useSession();
  const [busy, setBusy] = useState<boolean>(false);

  if (!supabase) {
    return (
      <button
        type="button"
        onClick={() => router.push("/login")}
        className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 shadow-sm transition hover:brightness-105"
        title="Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable auth"
      >
        Auth not configured
      </button>
    );
  }

  if (loading) {
    return (
      <div className="h-10 w-[112px] animate-pulse rounded-full bg-slate-100" />
    );
  }

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => router.push("/login")}
        className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
      >
        Sign in
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await supabase.auth.signOut();
        setBusy(false);
        router.replace("/");
      }}
      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
    >
      {busy ? "Signing out..." : "Sign out"}
    </button>
  );
}
