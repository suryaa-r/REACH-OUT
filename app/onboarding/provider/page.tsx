"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { type AuthRole } from "@/lib/auth/roles";

type Step = "phone" | "otp";

function normalizePhone(input: string): string {
  const trimmed = input.trim();
  if (trimmed.startsWith("+")) return trimmed;
  const digits = trimmed.replace(/[^\d]/g, "");
  if (digits.length === 0) return "+91";
  if (digits.startsWith("91") && digits.length >= 12) return `+${digits}`;
  return `+91${digits}`;
}

function friendlySupabaseAuthError(message: string): string {
  const lower = message.toLowerCase();

  if (
    lower.includes("phone") &&
    (lower.includes("disabled") ||
      lower.includes("not allowed") ||
      lower.includes("provider"))
  ) {
    return "Phone auth appears to be disabled in Supabase. Enable Auth → Providers → Phone in your Supabase dashboard, then try again.";
  }

  return message;
}

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const supabase = useMemo(() => createClient(), []);

  const initialRole = (params.get("role") as AuthRole | null) ?? "user";
  const [role, setRole] = useState<AuthRole>(
    initialRole === "provider" ? "provider" : "user"
  );

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState<string>("+91");
  const [otp, setOtp] = useState<string>("");

  const [busy, setBusy] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
      <header className="sticky top-0 z-30 border-b border-sky-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 shadow-sm" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-slate-900">
                ReachOut
              </div>
              <div className="text-xs text-slate-500">Phone OTP login</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            Back
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-16 pt-10">
        {!supabase ? (
          <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 shadow-sm">
            <div className="text-base font-semibold">Supabase is not configured</div>
            <div className="mt-2 text-amber-900/80">
              Set{" "}
              <span className="font-semibold">NEXT_PUBLIC_SUPABASE_URL</span>{" "}
              and{" "}
              <span className="font-semibold">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </span>{" "}
              in your environment, then reload to enable Phone OTP login.
            </div>
          </div>
        ) : (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-lg font-semibold text-slate-900">
                  Sign in to continue
                </div>
                <div className="text-sm text-slate-600">
                  Choose your app, then verify your phone number.
                </div>
              </div>

              <div className="flex gap-2">
                {(["user", "provider"] as const).map((r) => {
                  const active = role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={[
                        "rounded-full border px-4 py-2 text-xs font-semibold shadow-sm transition",
                        active
                          ? "border-sky-200 bg-sky-50 text-sky-700"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      {r === "user" ? "Customer" : "Provider"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              {error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                  {error}
                </div>
              ) : null}
              {info ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  {info}
                </div>
              ) : null}

              {step === "phone" ? (
                <>
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Phone number
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91XXXXXXXXXX"
                      inputMode="tel"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-200 focus:ring-4 focus:ring-sky-100"
                    />
                    <div className="mt-2 text-xs text-slate-500">
                      Use E.164 format (e.g. +91...). SMS delivery depends on
                      your Supabase phone auth setup.
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      setError(null);
                      setInfo(null);

                      const normalized = normalizePhone(phone);
                      setPhone(normalized);

                      const { error: e } = await supabase.auth.signInWithOtp({
                        phone: normalized,
                        options: { shouldCreateUser: true },
                      });
                      console.log(
                        `[Login] signInWithOtp result. phone: ${normalized} error: ${e?.message ?? "none"}`
                      );

                      setBusy(false);

                      if (e) {
                        setError(friendlySupabaseAuthError(e.message));
                        return;
                      }

                      setInfo("OTP sent. Check your SMS messages.");
                      setStep("otp");
                    }}
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
                  >
                    {busy ? "Sending..." : "Send OTP"}
                  </button>
                </>
              ) : (
                <>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    Sending OTP to{" "}
                    <span className="font-semibold">{phone}</span>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Enter OTP
                    </label>
                    <input
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/[^\d]/g, "").slice(0, 6))
                      }
                      placeholder="6-digit code"
                      inputMode="numeric"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-200 focus:ring-4 focus:ring-sky-100"
                    />
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      disabled={busy || otp.length < 4}
                      onClick={async () => {
                        setBusy(true);
                        setError(null);
                        setInfo(null);

                        const { error: e } = await supabase.auth.verifyOtp({
                          phone,
                          token: otp,
                          type: "sms",
                        });
                        console.log(
                          `[Login] verifyOtp result. phone: ${phone} otp: ${otp} error: ${e?.message ?? "none"}`
                        );

                        if (e) {
                          setBusy(false);
                          setError(friendlySupabaseAuthError(e.message));
                          return;
                        }

                        await supabase.auth.updateUser({ data: { role } });
                        console.log(`[Login] updateUser role. role: ${role}`);

                        setBusy(false);

                        router.replace(
                          role === "provider"
                            ? "/onboarding/provider"
                            : "/onboarding/user"
                        );
                      }}
                      className="inline-flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
                    >
                      {busy ? "Verifying..." : "Verify & Continue"}
                    </button>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setStep("phone");
                        setOtp("");
                        setError(null);
                        setInfo(null);
                      }}
                      className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      Change number
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      setError(null);
                      setInfo(null);

                      const { error: e } = await supabase.auth.signInWithOtp({
                        phone,
                        options: { shouldCreateUser: true },
                      });
                      console.log(
                        `[Login] resend signInWithOtp. phone: ${phone} error: ${e?.message ?? "none"}`
                      );

                      setBusy(false);

                      if (e) setError(friendlySupabaseAuthError(e.message));
                      else setInfo("OTP resent.");
                    }}
                    className="text-left text-xs font-semibold text-sky-700 hover:underline disabled:opacity-60"
                  >
                    Resend OTP
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">
            What happens next?
          </div>
          <div className="mt-2 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4">
              Step-by-step onboarding
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-emerald-50 p-4">
              Profile setup
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4">
              KYC later (Phase 1)
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
