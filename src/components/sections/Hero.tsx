"use client";

import { ArrowDown, ChevronRight } from "lucide-react";
import { useLanguage } from "@/content/language";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center px-5 pt-24 pb-16 text-center"
    >
            <ul className="hero-in flex flex-wrap justify-center gap-2" style={{ animationDelay: "0s" }}>
        {t.hero.pills.map((p) => (
          <li key={p} className="glass-soft rounded-full px-3.5 py-1.5 text-sm text-muted">
            {p}
          </li>
        ))}
      </ul>

      <h1
        className="hero-in mt-8 font-display text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl lg:text-8xl"
        style={{ animationDelay: "0.1s" }}
      >
        <span className="block text-ink/70">{t.hero.greeting}</span>
        {t.hero.name}
      </h1>

      <p
        className="hero-in mt-6 max-w-2xl text-lg leading-relaxed text-muted text-balance md:text-xl"
        style={{ animationDelay: "0.2s" }}
      >
        {t.hero.tagline}
      </p>

      <div className="hero-in mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.3s" }}>
        <a
          href="#contact"
          className="inline-flex h-12 items-center gap-1 rounded-full bg-accent px-7 font-medium text-white transition-colors hover:bg-accent-strong"
        >
          {t.hero.cta}
          <ChevronRight size={18} aria-hidden />
        </a>
        <a
          href="#about"
          className="inline-flex h-12 items-center rounded-full px-7 font-medium text-accent transition-colors hover:bg-surface"
        >
          {t.hero.learnMore}
        </a>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 flex items-center gap-1.5 text-sm text-muted"
        aria-label={t.hero.scroll}
      >
        {t.hero.scroll}
        <ArrowDown size={14} className="motion-safe:animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
