"use client";

import { useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "@/content/language";

const links = ["home", "about", "projects", "services", "contact"] as const;

export default function Navbar() {
  const { t, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-strong border-x-0 border-t-0">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5"
      >
        <a href="#home" className="font-display text-lg font-semibold tracking-tight">
          Jacly<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="text-sm text-muted transition-colors hover:text-ink">
                {t.nav[l]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.language.switchTo}
            title={t.language.switchTo}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            <Languages size={16} aria-hidden />
            {t.language.label}
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={t.nav.menu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-surface md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="menu-mobile" className="glass-strong border-x-0 border-b-0 px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                onClick={() => setOpen(false)}
                className="block border-b border-line/30 py-3 text-lg"
              >
                {t.nav[l]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
