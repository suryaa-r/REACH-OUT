"use client";

import React, { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import AuthButton from "@/components/AuthButton";
import { useRequireRole } from "@/lib/auth/useSession";

type Booking = {
  id: string;
  customer: string;
  service: "Babysitter" | "Elder-care";
  when: string;
  duration: string;
  payout: number;
  status: "New" | "Accepted" | "Completed";
};

const SAMPLE_BOOKINGS: Booking[] = [
  {
    id: "b1",
    customer: "Riya S.",
    service: "Babysitter",
    when: "Today • 5:00 PM",
    duration: "2 hrs",
    payout: 380,
    status: "New",
  },
  {
    id: "b2",
    customer: "Anand K.",
    service: "Elder-care",
    when: "Tomorrow • 10:00 AM",
    duration: "Full-day",
    payout: 1800,
    status: "Accepted",
  },
];

function formatINR(amount: number) {
  return `₹${amount}`;
}

export default function ProviderAppHome() {
  const { ready } = useRequireRole("provider");

  const [available, setAvailable] = useState<boolean>(true);
  const [kycStatus, setKycStatus] = useState<"Pending" | "Verified">("Pending");

  const todaysEarnings = useMemo(() => 380, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-6 w-48 animate-pulse rounded bg-slate-100" />
            <div className="mt-3 h-4 w-80 animate-pulse rounded bg-slate-100" />
            <div className="mt-6 h-10 w-28 animate-pulse rounded-2xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      area="provider"
      title="Provider App"
      subtitle="KYC-first onboarding • Bookings • Earnings"
      rightSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setKycStatus((s) => (s === "Pending" ? "Verified" : "Pending"))
            }
            className={[
              "rounded-full border px-3 py-2 text-xs font-semibold shadow-sm transition",
              kycStatus === "Verified"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:brightness-105"
                : "border-amber-200 bg-amber-50 text-amber-800 hover:brightness-105",
            ].join(" ")}
            aria-label="Toggle KYC badge (UI only)"
          >
            KYC: {kycStatus}
          </button>

          <AuthButton />
        </div>
      }
    >
      <div className="grid gap-4">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Availability
              </div>
              <div className="text-xs text-slate-500">
                Toggle to receive bookings (UI only)
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAvailable((v) => !v)}
              className={[
                "inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm transition",
                available
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:brightness-105"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
              ].join(" ")}
              aria-pressed={available}
            >
              <span
                className={[
                  "h-2.5 w-2.5 rounded-full",
                  available ? "bg-emerald-500" : "bg-slate-400",
                ].join(" ")}
              />
              {available ? "Online (Accepting)" : "Offline"}
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                label: "Identity badge",
                value: kycStatus === "Verified" ? "VERIFIED" : "PENDING",
                tone:
                  kycStatus === "Verified"
                    ? "from-emerald-50 to-white"
                    : "from-amber-50 to-white",
              },
              {
                label: "Skills",
                value: "Babysitter • Elder-care",
                tone: "from-sky-50 to-white",
              },
              {
                label: "Training",
                value: "3 videos",
                tone: "from-slate-50 to-white",
              },
            ].map((x) => (
              <div
                key={x.label}
                className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${x.tone} p-4`}
              >
                <div className="text-xs font-semibold text-slate-900">
                  {x.label}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  {x.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  UI placeholder
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="bookings"
          className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Live bookings
              </div>
              <div className="text-xs text-slate-500">
                Accept/reject flow scaffold
              </div>
            </div>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
              {SAMPLE_BOOKINGS.length} active
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {SAMPLE_BOOKINGS.map((b) => (
              <div
                key={b.id}
                className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">
                      {b.customer} • {b.service}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {b.when} • {b.duration}
                    </div>
                  </div>
                  <span
                    className={[
                      "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
                      b.status === "New"
                        ? "bg-amber-50 text-amber-800"
                        : b.status === "Accepted"
                          ? "bg-sky-50 text-sky-700"
                          : "bg-emerald-50 text-emerald-700",
                    ].join(" ")}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900">
                    Payout: {formatINR(b.payout)}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-50"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      className="rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-105"
                    >
                      Accept
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-semibold text-slate-700">
                      Chat
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Time-limited
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] font-semibold text-slate-700">
                      Location
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Track route
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="earnings"
          className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Earnings dashboard
              </div>
              <div className="text-xs text-slate-500">
                Withdraw to bank (later)
              </div>
            </div>
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
            >
              Withdraw
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 to-white p-4">
              <div className="text-xs font-semibold text-slate-900">Today</div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                {formatINR(todaysEarnings)}
              </div>
              <div className="mt-1 text-xs text-slate-500">UI placeholder</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 to-white p-4">
              <div className="text-xs font-semibold text-slate-900">
                This week
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                {formatINR(2450)}
              </div>
              <div className="mt-1 text-xs text-slate-500">UI placeholder</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4">
              <div className="text-xs font-semibold text-slate-900">Rating</div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                4.8 ★
              </div>
              <div className="mt-1 text-xs text-slate-500">UI placeholder</div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
