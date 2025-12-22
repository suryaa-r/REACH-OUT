"use client";

import Link from "next/link";
import React from "react";

export type TopBarProps = {
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
};

export default function TopBar({ title, subtitle, rightSlot }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-100/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="h-10 w-10 shrink-0 rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 shadow-sm"
            aria-label="ReachOut Home"
          />
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold tracking-tight text-slate-900">
              {title}
            </div>
            <div className="truncate text-xs text-slate-500">
              {subtitle ?? "Trust-first services • Clean UI scaffold"}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 shadow-sm sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Bengaluru • Live
          </div>

          {rightSlot ?? (
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
              aria-label="Profile"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M20 21a8 8 0 0 0-16 0" />
                <circle cx="12" cy="8" r="4" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
