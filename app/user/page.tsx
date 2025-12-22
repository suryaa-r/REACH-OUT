"use client";

import React, { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import AuthButton from "@/components/AuthButton";
import { useRequireRole } from "@/lib/auth/useSession";

type CategoryKey = "babysitter" | "eldercare";

type Provider = {
  id: string;
  name: string;
  service: "Babysitter" | "Elder-care";
  rating: number;
  distanceKm: number;
  experienceYears: number;
  priceHr: number;
  verified: boolean;
  availableNow: boolean;
};

const PROVIDERS: Provider[] = [
  {
    id: "p1",
    name: "Ayesha Khan",
    service: "Babysitter",
    rating: 4.9,
    distanceKm: 1.2,
    experienceYears: 2,
    priceHr: 199,
    verified: true,
    availableNow: true,
  },
  {
    id: "p2",
    name: "Meera Iyer",
    service: "Elder-care",
    rating: 4.8,
    distanceKm: 2.0,
    experienceYears: 5,
    priceHr: 249,
    verified: true,
    availableNow: true,
  },
  {
    id: "p3",
    name: "Sana Shaikh",
    service: "Babysitter",
    rating: 4.7,
    distanceKm: 0.8,
    experienceYears: 1,
    priceHr: 179,
    verified: true,
    availableNow: false,
  },
];

function formatINR(amount: number) {
  return `₹${amount}`;
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
      {children}
    </span>
  );
}

function ProviderCard({
  provider,
  onSelect,
}: {
  provider: Provider;
  onSelect: (p: Provider) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(provider)}
      className="w-full text-left"
    >
      <div className="group flex items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-11 w-11 shrink-0 rounded-2xl bg-gradient-to-br from-sky-500/25 to-emerald-500/25" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="truncate text-sm font-semibold text-slate-900">
                {provider.name}
              </div>
              {provider.verified ? (
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  VERIFIED
                </span>
              ) : null}
            </div>
            <div className="mt-0.5 truncate text-xs text-slate-500">
              {provider.service} • {provider.rating.toFixed(1)} ★ •{" "}
              {provider.experienceYears} yr • {provider.distanceKm.toFixed(1)} km
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Chip>{formatINR(provider.priceHr)}/hr</Chip>
              <Chip>
                {provider.availableNow ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Available now
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    Busy
                  </span>
                )}
              </Chip>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <div className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition group-hover:bg-sky-50">
            Book
          </div>
        </div>
      </div>
    </button>
  );
}

function BookingDrawer({
  open,
  provider,
  onClose,
}: {
  open: boolean;
  provider: Provider | null;
  onClose: () => void;
}) {
  const [selectedDay, setSelectedDay] = useState<number>(12);
  const [selectedSlot, setSelectedSlot] = useState<string>("10:00");
  const [mode, setMode] = useState<"hourly" | "full-day">("hourly");

  const price = useMemo(() => {
    if (!provider) return 0;
    if (mode === "full-day") return provider.priceHr * 8;
    return provider.priceHr;
  }, [provider, mode]);

  return (
    <div
      className={[
        "fixed inset-0 z-50 transition",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      <div
        className={[
          "absolute inset-0 bg-slate-900/30 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <div
        className={[
          "absolute inset-x-0 bottom-0 mx-auto max-w-2xl px-4 pb-5 transition",
          open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        ].join(" ")}
      >
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/15">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">
                {provider ? `Book ${provider.name}` : "Book provider"}
              </div>
              <div className="text-xs text-slate-500">
                Calendar + slot selection (UI only)
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(["hourly", "full-day"] as const).map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={[
                    "rounded-full border px-4 py-2 text-xs font-semibold transition",
                    active
                      ? "border-sky-200 bg-sky-50 text-sky-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                  ].join(" ")}
                >
                  {m === "hourly" ? "Hourly" : "Full-day"}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-900">
                Select date
              </div>
              <div className="text-xs text-slate-500">This week</div>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs">
              {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
                <div key={d} className="text-slate-500">
                  {d}
                </div>
              ))}
              {Array.from({ length: 14 }).map((_, i) => {
                const day = i + 10;
                const active = day === selectedDay;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={[
                      "rounded-2xl border px-0 py-2 font-medium transition",
                      active
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50",
                    ].join(" ")}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {["9:00", "10:00", "11:00", "12:00", "2:00", "4:00"].map((t) => {
                const active = t === selectedSlot;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedSlot(t)}
                    className={[
                      "rounded-full border px-3 py-1 text-xs font-medium transition",
                      active
                        ? "border-sky-200 bg-sky-50 text-sky-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                    ].join(" ")}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-600">
              Estimated total:{" "}
              <span className="font-semibold text-slate-900">
                {formatINR(price)}
              </span>{" "}
              <span className="text-xs text-slate-500">
                ({mode === "full-day" ? "8 hrs" : "1 hr"} • {selectedSlot} •{" "}
                day {selectedDay})
              </span>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              Continue to Payment
            </button>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {[
              { label: "Masked Call", hint: "In-app calling" },
              { label: "Live Location", hint: "Tracking" },
              { label: "SOS", hint: "Emergency button" },
            ].map((x) => (
              <div
                key={x.label}
                className="rounded-3xl border border-slate-200 bg-white p-4"
              >
                <div className="text-xs font-semibold text-slate-900">
                  {x.label}
                </div>
                <div className="mt-1 text-xs text-slate-500">{x.hint}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UserAppHome() {
  const { ready } = useRequireRole("user");
  const [query, setQuery] = useState<string>("");
  const [category, setCategory] = useState<CategoryKey>("babysitter");
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

  const filtered = useMemo(() => {
    const service =
      category === "babysitter" ? "Babysitter" : ("Elder-care" as const);
    return PROVIDERS.filter((p) => {
      const matchesService = p.service === service;
      const matchesQuery =
        query.trim().length === 0 ||
        p.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesService && matchesQuery;
    }).sort((a, b) => Number(b.availableNow) - Number(a.availableNow));
  }, [category, query]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-6 w-40 animate-pulse rounded bg-slate-100" />
            <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-100" />
            <div className="mt-6 h-10 w-28 animate-pulse rounded-2xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      area="user"
      title="User App"
      subtitle="Find verified babysitters & elder-care helpers"
      rightSlot={
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            Wallet: ₹0
          </button>
          <AuthButton />
        </div>
      }
    >
      <section className="grid gap-4">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">
                Book a verified helper
              </div>
              <div className="text-xs text-slate-500">
                Real-time availability preview (UI scaffold)
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 shadow-sm sm:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Location ready
              </div>
              <button
                type="button"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
              >
                Filters
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label className="text-xs font-medium text-slate-600">
                Search provider
              </label>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name..."
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-200 focus:ring-4 focus:ring-sky-100"
              />
            </div>

            <div className="sm:w-[260px]">
              <label className="text-xs font-medium text-slate-600">
                Category
              </label>
              <div className="mt-1 flex gap-2 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
                {[
                  { key: "babysitter", label: "Babysitter" },
                  { key: "eldercare", label: "Elder-care" },
                ].map((c) => {
                  const active = category === (c.key as CategoryKey);
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setCategory(c.key as CategoryKey)}
                      className={[
                        "flex-1 rounded-2xl px-4 py-2 text-xs font-semibold transition",
                        active
                          ? "bg-gradient-to-br from-sky-600 to-emerald-600 text-white"
                          : "text-slate-700 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Providers near you
              </div>
              <div className="text-xs text-slate-500">
                Tap a card to start booking
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Online updates (coming in Step 3)
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((p) => (
              <ProviderCard
                key={p.id}
                provider={p}
                onSelect={(prov) => setSelectedProvider(prov)}
              />
            ))}
          </div>
        </div>

        <section id="bookings" className="mt-2 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Your bookings
              </div>
              <div className="text-xs text-slate-500">Placeholder list</div>
            </div>
            <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              0 upcoming
            </span>
          </div>

          <div className="mt-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
            Bookings will appear here with tracking, chat and masked calling.
          </div>
        </section>

        <section id="chat" className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Chat + Voice call
              </div>
              <div className="text-xs text-slate-500">UI scaffold</div>
            </div>
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
            >
              Start chat
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-900">
                Messages
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Time-limited chats during bookings.
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-semibold text-slate-900">
                Masked Calls
              </div>
              <div className="mt-1 text-xs text-slate-500">
                In-app calling with privacy.
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* SOS button (UI only) */}
      <button
        type="button"
        className="fixed bottom-24 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-rose-600 to-orange-500 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-rose-600/20 transition hover:brightness-105 sm:right-6"
        aria-label="Emergency SOS"
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
          SOS
        </span>
        Emergency
      </button>

      <BookingDrawer
        open={selectedProvider !== null}
        provider={selectedProvider}
        onClose={() => setSelectedProvider(null)}
      />
    </AppShell>
  );
}
