"use client";

import { Code2, Languages, Users, Wrench } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal, SectionHeading } from "../Reveal";

const icons = [Languages, Code2, Wrench, Users];

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.skills.groups.map((g, i) => {
            const Icon = icons[i] ?? Code2;
            return (
              <Reveal key={g.category} delay={i * 0.08} className="h-full">
                <article className="h-full rounded-3xl glass p-7">
                  <Icon size={22} className="text-accent" aria-hidden />
                  <h3 className="mt-4 font-display text-xl font-semibold">{g.category}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
