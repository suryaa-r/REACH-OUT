"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export type AppArea = "user" | "provider" | "admin";

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

function Icon({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-2xl">
      {children}
    </span>
  );
}

function getNav(area: AppArea): NavItem[] {
  if (area === "provider") {
    return [
      {
        label: "Home",
        href: "/provider",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z" />
            </svg>
          </Icon>
        ),
      },
      {
        label: "Bookings",
        href: "/provider#bookings",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M8 6V4m8 2V4M4 9h16M6 13h4m-4 4h6" />
              <path d="M6 21h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
            </svg>
          </Icon>
        ),
      },
      {
        label: "Earnings",
        href: "/provider#earnings",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M12 1v22" />
              <path d="M17 5H10a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H7" />
            </svg>
          </Icon>
        ),
      },
    ];
  }

  if (area === "admin") {
    return [
      {
        label: "Dashboard",
        href: "/admin",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M3 12h8V3H3v9Zm10 9h8V9h-8v12ZM3 21h8v-7H3v7Zm10-14h8V3h-8v4Z" />
            </svg>
          </Icon>
        ),
      },
      {
        label: "KYC",
        href: "/admin#kyc",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </Icon>
        ),
      },
      {
        label: "Support",
        href: "/admin#support",
        icon: (
          <Icon>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M4 4h16v12H5.5L4 17.5V4Z" />
              <path d="M7 8h10M7 11h7" />
            </svg>
          </Icon>
        ),
      },
    ];
  }

  // user
  return [
    {
      label: "Home",
      href: "/user",
      icon: (
        <Icon>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z" />
          </svg>
        </Icon>
      ),
    },
    {
      label: "Bookings",
      href: "/user#bookings",
      icon: (
        <Icon>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M8 6V4m8 2V4M4 9h16M6 13h4m-4 4h6" />
            <path d="M6 21h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
          </svg>
        </Icon>
      ),
    },
    {
      label: "Chat",
      href: "/user#chat",
      icon: (
        <Icon>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M4 4h16v12H5.5L4 17.5V4Z" />
            <path d="M7 8h10M7 11h7" />
          </svg>
        </Icon>
      ),
    },
  ];
}

export default function BottomNav({ area }: { area: AppArea }) {
  const pathname = usePathname();
  const items = getNav(area);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 pb-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav className="mx-auto flex w-full max-w-md items-center justify-between gap-2 rounded-[1.75rem] border border-slate-200 bg-white/80 p-2 shadow-lg shadow-slate-900/10 backdrop-blur">
          {items.map((item) => {
            const active = pathname === item.href || pathname === item.href.split("#")[0];
            return (
              <Link
                key={item.label}
                href={item.href}
                className={[
                  "group flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[1.25rem] px-2 py-2 text-xs font-medium transition",
                  active
                    ? "bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50",
                ].join(" ")}
              >
                <span
                  className={[
                    "transition",
                    active ? "text-white" : "text-slate-700 group-hover:text-slate-900",
                  ].join(" ")}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
