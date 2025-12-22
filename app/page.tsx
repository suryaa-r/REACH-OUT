import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
      <header className="sticky top-0 z-20 border-b border-sky-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 shadow-sm" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight text-slate-900">
                ReachOut
              </div>
              <div className="text-xs text-slate-500">
                Verified help. Safer care.
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-2 sm:flex">
            <Link
              href="/user"
              className="rounded-full border border-sky-100 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:border-sky-200 hover:bg-sky-50"
            >
              User App
            </Link>
            <Link
              href="/provider"
              className="rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50"
            >
              Provider App
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Admin SaaS
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-16 pt-10">
        <section className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white px-3 py-1 text-xs text-slate-600 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Real-time availability • Verified providers
            </div>

            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Book trusted babysitters & elder-care helpers — fast, safe, and
              verified.
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600">
              ReachOut is a service marketplace focused on trust: only verified
              female providers, KYC-first onboarding, live tracking, masked
              calling, and safety features designed for families.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/user"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                Open User App
                <span className="transition group-hover:translate-x-0.5">→</span>
              </Link>
              <Link
                href="/provider"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
              >
                Open Provider App
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
              >
                Open Admin SaaS
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: "KYC Verified",
                  desc: "Badges & audits built-in.",
                  tone: "from-emerald-500/15 to-emerald-500/5",
                },
                {
                  title: "Live Tracking",
                  desc: "Provider ETAs & route.",
                  tone: "from-sky-500/15 to-sky-500/5",
                },
                {
                  title: "SOS Ready",
                  desc: "Safety-first flows.",
                  tone: "from-slate-900/10 to-slate-900/5",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className={`rounded-3xl border border-slate-200 bg-gradient-to-b ${c.tone} p-4 shadow-sm`}
                >
                  <div className="text-sm font-semibold text-slate-900">
                    {c.title}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-sky-200/70 via-white to-emerald-200/70 blur-2xl" />
            <div className="rounded-[2rem] border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    Real-time Providers
                  </div>
                  <div className="text-xs text-slate-500">
                    Sample UI (Phase 1)
                  </div>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  12 available now
                </div>
              </div>

              <div className="mt-4 grid gap-3">
                {[
                  {
                    name: "Ayesha • Babysitter",
                    meta: "4.9 • 2 yrs • 1.2 km",
                    price: "₹199/hr",
                  },
                  {
                    name: "Meera • Elder-care",
                    meta: "4.8 • 5 yrs • 2.0 km",
                    price: "₹249/hr",
                  },
                  {
                    name: "Sana • Babysitter",
                    meta: "4.7 • 1 yr • 0.8 km",
                    price: "₹179/hr",
                  },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="group flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-sky-500/30 to-emerald-500/30" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">
                            {p.name}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {p.meta}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <div className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                        VERIFIED
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {p.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-sky-50 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-slate-900">
                    Booking Preview
                  </div>
                  <div className="text-xs text-slate-500">Calendar + slots</div>
                </div>

                <div className="mt-3 grid grid-cols-7 gap-2 text-center text-xs">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, idx) => (
                    <div key={`${d}-${idx}`} className="text-slate-500">
                      {d}
                    </div>
                  ))}
                  {Array.from({ length: 21 }).map((_, i) => {
                    const day = i + 1;
                    const active = day === 12 || day === 13;
                    return (
                      <div
                        key={day}
                        className={[
                          "rounded-2xl border px-0 py-2 font-medium transition",
                          active
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50",
                        ].join(" ")}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["9:00", "10:00", "11:00", "12:00", "2:00", "4:00"].map(
                    (t, idx) => (
                      <div
                        key={t}
                        className={[
                          "rounded-full border px-3 py-1 text-xs font-medium transition",
                          idx === 1
                            ? "border-sky-200 bg-sky-50 text-sky-700"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                        ].join(" ")}
                      >
                        {t}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-lg font-semibold text-slate-900">
                Phase 1: Core care services
              </div>
              <div className="text-sm text-slate-600">
                Babysitter & Elder-care, with verification-first safety.
              </div>
            </div>
            <div className="text-xs text-slate-500">
              Next: Auth, KYC, bookings, realtime
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                title: "Babysitter services",
                desc: "Hourly or full-day help with safety controls.",
                tone: "from-sky-50 to-white",
              },
              {
                title: "Elder-care services",
                desc: "Companion care, home support, tracking & SOS.",
                tone: "from-emerald-50 to-white",
              },
            ].map((c) => (
              <div
                key={c.title}
                className={`rounded-3xl border border-slate-200 bg-gradient-to-br ${c.tone} p-5`}
              >
                <div className="text-sm font-semibold text-slate-900">
                  {c.title}
                </div>
                <div className="mt-1 text-sm text-slate-600">{c.desc}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["KYC Badge", "Masked Call", "Live Location", "Secure Pay"].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                      >
                        {chip}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} ReachOut</div>
          <div className="hidden sm:block">
            UI scaffolding only (Step 1) — no backend integrations yet.
          </div>
        </div>
      </footer>
    </div>
  );
}
