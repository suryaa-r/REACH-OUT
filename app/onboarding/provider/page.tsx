"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useSession } from "@/lib/auth/useSession";
import { type ProviderServiceKey } from "@/lib/auth/roles";

const SERVICES: Array<{ key: ProviderServiceKey; label: string }> = [
  { key: "babysitter", label: "Babysitter" },
  { key: "eldercare", label: "Elder-care" },
];

export default function ProviderOnboardingPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const { loading, user, role, metadata } = useSession();

  const [fullName, setFullName] = useState<string>(metadata.full_name ?? "");
  const [city, setCity] = useState<string>(metadata.city ?? "Bengaluru");
  const [selected, setSelected] = useState<ProviderServiceKey[]>(
    metadata.provider_services ?? ["babysitter"]
  );

  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login?role=provider");
      return;
    }

    if (role === "user") {
      router.replace("/onboarding/user");
      return;
    }

    if (role === "admin") {
      router.replace("/admin");
      return;
    }

    if (metadata.provider_onboarded) {
      router.replace("/provider");
    }
  }, [loading, metadata.provider_onboarded, role, router, user]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
      <header className="sticky top-0 z-30 border-b border-sky-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 shadow-sm" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-slate-900">ReachOut</div>
              <div className="text-xs text-slate-500">Provider onboarding</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            Exit
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-16 pt-10">
        {!supabase ? (
          <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 shadow-sm">
            Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to
            enable onboarding.
          </div>
        ) : (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-lg font-semibold text-slate-900">Create your provider profile</div>
            <div className="mt-1 text-sm text-slate-600">
              KYC verification will be added later. (For now we store status as{" "}
              <span className="font-semibold">pending</span>.)
            </div>

            {error ? (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            ) : null}

            <div className="mt-5 grid gap-4">
              <div>
                <label className="text-xs font-medium text-slate-600">Full name</label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-200 focus:ring-4 focus:ring-sky-100"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600">City</label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-200 focus:ring-4 focus:ring-sky-100"
                  placeholder="Bengaluru"
                />
              </div>

              <div>
                <div className="text-xs font-medium text-slate-600">Select skills (Phase 1)</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {SERVICES.map((s) => {
                    const active = selected.includes(s.key);
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => {
                          setSelected((prev) =>
                            prev.includes(s.key) ? prev.filter((x) => x !== s.key) : [...prev, s.key]
                          );
                        }}
                        className={[
                          "rounded-3xl border p-4 text-left shadow-sm transition",
                          active
                            ? "border-emerald-200 bg-emerald-50"
                            : "border-slate-200 bg-white hover:bg-slate-50",
                        ].join(" ")}
                      >
                        <div className="text-sm font-semibold text-slate-900">{s.label}</div>
                        <div className="mt-1 text-xs text-slate-500">Tap to {active ? "remove" : "add"}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={busy || fullName.trim().length < 2 || selected.length === 0}
                onClick={async () => {
                  setBusy(true);
                  setError(null);

                  const { error: e } = await supabase.auth.updateUser({
                    data: {
                      role: "provider",
                      full_name: fullName.trim(),
                      city: city.trim(),
                      provider_services: selected,
                      provider_onboarded: true,
                      kyc_status: "pending",
                    },
                  });

                  setBusy(false);

                  if (e) {
                    setError(e.message);
                    return;
                  }

                  router.replace("/provider");
                }}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
              >
                {busy ? "Saving..." : "Continue to Provider App"}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
