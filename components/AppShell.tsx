"use client";

import React from "react";
import TopBar, { type TopBarProps } from "@/components/TopBar";
import BottomNav, { type AppArea } from "@/components/BottomNav";

type AppShellProps = {
  area: AppArea;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  rightSlot?: TopBarProps["rightSlot"];
};

export default function AppShell({
  area,
  title,
  subtitle,
  children,
  rightSlot,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-sky-50">
      <TopBar title={title} subtitle={subtitle} rightSlot={rightSlot} />

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-5 sm:px-6">
        {children}
      </main>

      <BottomNav area={area} />
    </div>
  );
}
