"use client";

import { Code2, Database, MonitorSmartphone, Palette, SearchCheck, Workflow } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal, SectionHeading } from "../Reveal";

const icons = [Code2, SearchCheck, Palette, Database, Workflow, MonitorSmartphone];

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;
  return (
    <section id="services" className="bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={s.title} subtitle={`${s.titleAccent} ${s.subtitle}`} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((x, i) => {
            const Icon = icons[i] ?? Code2;
            return (
              <Reveal key={x.service} delay={(i % 3) * 0.08} className="h-full">
                <article className="h-full rounded-3xl glass p-8 transition-transform duration-300 motion-safe:hover:-translate-y-1">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Icon size={22} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{x.service}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{x.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
