"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/beta80", label: "Beta80" },
  { href: "/caso-studio", label: "Caso studio" },
  { href: "/metodologia", label: "Metodologia" },
  { href: "/riflessioni", label: "Riflessioni" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0066cc] text-sm font-semibold text-white">
            C
          </span>
          <p className="text-sm font-semibold text-slate-900">
            Capolavoro 2026
          </p>
        </Link>
        <div className="hidden items-center gap-4 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  isActive
                    ? "bg-[#0066cc] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label="Apri menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200"
          >
            <span className="flex h-4 w-5 flex-col justify-between">
              <span className="h-0.5 w-full rounded bg-slate-700" />
              <span className="h-0.5 w-full rounded bg-slate-700" />
              <span className="h-0.5 w-full rounded bg-slate-700" />
            </span>
          </button>
        </div>
      </nav>
      <div
        className={`md:hidden ${
          isOpen ? "block" : "hidden"
        } border-t border-slate-200 bg-white px-5 py-4 shadow-sm`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-[#0066cc] text-white"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
