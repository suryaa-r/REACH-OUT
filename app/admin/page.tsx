"use client";

import React, { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";

type AdminTab = "overview" | "kyc" | "support";

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${tone} p-4 shadow-sm`}
    >
      <div className="text-xs font-semibold text-slate-900">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-slate-900">{value}</div>
      <div className="mt-1 text-xs text-slate-500">UI placeholder</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>("overview");

  const tabTitle = useMemo(() => {
    if (tab === "overview") return "Analytics overview";
    if (tab === "kyc") return "KYC verification queue";
    return "Support & escalations";
  }, [tab]);

  return (
    <AppShell
      area="admin"
      title="Admin SaaS"
      subtitle="Users • Providers • KYC • Pricing • Support • Analytics"
      rightSlot={
        <button
          type="button"
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          Super Admin
        </button>
      }
    >
      <section className="grid gap-4">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">
                {tabTitle}
              </div>
              <div className="text-xs text-slate-500">
                Dashboard scaffolding (no backend yet)
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {([
                { key: "overview", label: "Overview" },
                { key: "kyc", label: "KYC" },
                { key: "support", label: "Support" },
              ] as const).map((t) => {
                const active = tab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className={[
                      "rounded-full border px-4 py-2 text-xs font-semibold shadow-sm transition",
                      active
                        ? "border-sky-200 bg-sky-50 text-sky-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                    ].join(" ")}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {tab === "overview" ? (
          <div className="grid gap-3 md:grid-cols-4">
            <Stat label="New users" value="128" tone="from-sky-50 to-white" />
            <Stat
              label="Completed bookings"
              value="74"
              tone="from-emerald-50 to-white"
            />
            <Stat
              label="Revenue"
              value="₹52,400"
              tone="from-slate-50 to-white"
            />
            <Stat
              label="Failed payments"
              value="3"
              tone="from-rose-50 to-white"
            />
          </div>
        ) : null}

        {tab === "kyc" ? (
          <section
            id="kyc"
            className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Pending verification
                </div>
                <div className="text-xs text-slate-500">
                  Approve / reject workflow scaffold
                </div>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                6 pending
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                { name: "Meera Iyer", docs: "Aadhaar • PAN • Selfie" },
                { name: "Ayesha Khan", docs: "Aadhaar • Selfie" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="rounded-3xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {p.name}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">{p.docs}</div>
                    </div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                      Pending
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-50"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      className="rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-105"
                    >
                      Approve
                    </button>
                  </div>

                  <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                    Document viewer + fraud flags will be added later.
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {tab === "support" ? (
          <section
            id="support"
            className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Support tickets
                </div>
                <div className="text-xs text-slate-500">
                  Escalations + SOS follow-ups (UI scaffold)
                </div>
              </div>
              <button
                type="button"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
              >
                Create ticket
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              {[
                { id: "TCK-1042", title: "Payment failed but amount debited", sev: "High" },
                { id: "TCK-1039", title: "Provider late arrival complaint", sev: "Medium" },
              ].map((t) => (
                <div
                  key={t.id}
                  className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">
                      {t.id} • {t.title}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Owner assignment, notes, and resolution status later.
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={[
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        t.sev === "High"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-800",
                      ].join(" ")}
                    >
                      {t.sev}
                    </span>
                    <button
                      type="button"
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-50"
                    >
                      Open
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Pricing & promo controls
              </div>
              <div className="text-xs text-slate-500">
                Basic layout placeholder
              </div>
            </div>
            <div className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              Coming soon
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { label: "Base price/hr", value: "₹199" },
              { label: "Platform fee", value: "10%" },
              { label: "Active coupons", value: "2" },
            ].map((x) => (
              <div
                key={x.label}
                className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4"
              >
                <div className="text-xs font-semibold text-slate-900">
                  {x.label}
                </div>
                <div className="mt-1 text-lg font-semibold text-slate-900">
                  {x.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">UI placeholder</div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </AppShell>
  );
}
