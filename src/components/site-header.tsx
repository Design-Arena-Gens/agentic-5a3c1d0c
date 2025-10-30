'use client';

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="rounded-full bg-emerald-500/20 p-2 text-emerald-400">
            🚗
          </span>
          DriveSphere
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#lead"
            className="rounded-full bg-emerald-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Book a Test Drive
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-slate-100 transition hover:bg-slate-800 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          {open ? "✕" : "☰"}
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } flex flex-col gap-3 overflow-hidden border-t border-white/10 bg-slate-950 px-4 py-4 text-sm font-medium text-slate-200 transition-all md:hidden`}
      >
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-2 py-2 transition hover:bg-slate-800"
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="#lead"
          className="rounded-full bg-emerald-500 px-4 py-2 text-center font-semibold text-slate-950 transition hover:bg-emerald-400"
          onClick={() => setOpen(false)}
        >
          Book a Test Drive
        </Link>
      </nav>
    </header>
  );
}
