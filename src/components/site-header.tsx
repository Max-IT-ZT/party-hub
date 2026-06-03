"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Головна" },
  { href: "/events", label: "Події" },
  { href: "/calendar", label: "Календар" },
  { href: "/shopping", label: "Закупівлі" },
  { href: "/polls", label: "Опитування" },
  { href: "/gallery", label: "Галерея" },
  { href: "/statistics", label: "Статистика" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative mb-6 rounded-[2rem] border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/dashboard" className="inline-flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-3xl border border-white/10 bg-slate-950 shadow-lg shadow-primary/20">
            <Image
              src="/logo/logo.png"
              alt="Логотип Party Hub"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.45em] text-slate-400">
              Party Hub
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-slate-100 transition hover:border-primary hover:bg-primary/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-white/10 bg-slate-900/80 text-slate-100 transition hover:border-primary hover:bg-primary/10 xl:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Відкрити меню"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="mt-4 grid gap-3 rounded-3xl border border-white/10 bg-slate-900/95 p-4 xl:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 transition hover:border-primary hover:bg-primary/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
