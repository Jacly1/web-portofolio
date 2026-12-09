"use client";

import { Trophy } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal, SectionHeading } from "../Reveal";

export default function Achievements() {
  const { t } = useLanguage();
  return (
    <section id="achievements" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title={t.about.achievementsTitle} />
        <ul className="mt-14 grid gap-4 md:grid-cols-2">
          {t.about.achievements.map((x, i) => (
            <li key={x.title}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <div className="flex h-full gap-4 rounded-2xl glass p-6">
                  <Trophy size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="font-semibold">{x.title}</p>
                    <p className="mt-1 text-sm text-muted">{x.sub}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
