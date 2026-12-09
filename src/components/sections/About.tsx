"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal } from "../Reveal";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-2xl leading-relaxed font-light text-balance md:text-4xl md:leading-snug">
            {a.paragraph}
          </p>
        </Reveal>

        <dl className="mt-16 grid grid-cols-3 gap-4 text-center md:gap-8">
          {a.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight md:text-6xl">
                {s.value}
              </dd>
              <dt className="mt-1 text-sm text-muted md:text-base">{s.label}</dt>
            </Reveal>
          ))}
        </dl>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-3xl glass p-8">
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
                <GraduationCap size={22} className="text-accent" aria-hidden />
                {a.educationTitle}
              </h3>
              <p className="mt-5 text-lg font-semibold">{a.university}</p>
              <p className="text-muted">{a.degree}</p>
              <p className="text-sm text-muted">{a.period}</p>

              <p className="mt-6 text-sm font-semibold">{a.additionalLabel}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
                {a.additionalItems.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>

              <p className="mt-6 text-sm font-semibold">{a.thesisLabel}</p>
              <p className="mt-1 text-sm text-muted">{a.thesis}</p>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <article className="h-full rounded-3xl glass p-8">
              <h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
                <Briefcase size={22} className="text-accent" aria-hidden />
                {a.experienceTitle}
              </h3>
              <ol className="mt-6 space-y-6 border-l border-line pl-5">
                {a.experiences.map((e) => (
                  <li key={e.role + e.org} className="relative">
                    <span
                      aria-hidden
                      className="absolute top-2 -left-[25px] size-2 rounded-full bg-accent"
                    />
                    <p className="font-semibold">{e.role}</p>
                    <p className="text-sm text-muted">{e.org}</p>
                    <p className="text-sm text-muted">{e.period}</p>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
