"use client";

import { Dashboard } from "@/components/dashboard";
import { CommandBar } from "@/components/command-bar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-emerald/20 flex items-center justify-center">
              <span className="text-emerald font-bold text-sm">O</span>
            </div>
            <span className="font-semibold text-sm tracking-tight">Oasis Inventory</span>
          </div>
          <CommandBar />
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Dashboard />
      </main>
    </div>
  );
}
