"use client";

import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal, SectionHeading } from "../Reveal";

// Metadata proyek yang tidak bergantung bahasa (urutan sama dengan t.projects.items)
const assets = [
  {
    image: "/assets/Web-yarsi.png",
    href: "#",
    tech: ["SLiMS", "Laravel", "PHP", "MySQL", "Google OAuth (Socialite)", "SweetAlert", "JavaScript", "Figma"],
  },
  {
    image: "/assets/Web-akunaja.png",
    href: "https://akunaja.id/",
    tech: ["Laravel", "Tailwind CSS", "MySQL", "JavaScript", "Payment Gateway"],
  },
  {
    image: "/assets/Web-sisfota.png",
    href: "https://sisfota.fmipa-untan.id/login",
    tech: ["Laravel", "OAuth 2.0", "MySQL", "Bootstrap"],
  },
  {
    image: "/assets/Web-kimia.png",
    href: "https://biology.fmipa.untan.ac.id/",
    tech: ["WordPress", "MySQL", "Figma", "CSS"],
  },
  {
    image: "/assets/Web-arcia.png",
    href: "#",
    tech: ["Laravel", "MySQL", "Bootstrap", "Figma", "Safety Stock"],
  },
  {
    image: "/assets/Web-cheve.png",
    href: "#",
    tech: ["Laravel", "MySQL", "Tailwind CSS", "Figma"],
  },
];

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section id="projects" className="bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {p.items.map((item, i) => {
            const a = assets[i];
            if (!a) return null;
            const isPublic = a.href !== "#";
            return (
              <Reveal key={item.title} delay={(i % 2) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl glass transition-transform duration-300 motion-safe:hover:-translate-y-1">
                  <div className="overflow-hidden bg-surface">
                    <Image
                      src={a.image}
                      alt={item.title}
                      width={1200}
                      height={675}
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="aspect-video w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-xs text-muted">{item.period}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.fullDescription}</p>
                    <p className="mt-5 text-xs font-medium text-muted">{p.techLabel}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {a.tech.map((x) => (
                        <li key={x} className="glass-soft rounded-full px-2.5 py-1 text-xs text-muted">
                          {x}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      {isPublic ? (
                        <a
                          href={a.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                        >
                          {p.visit}
                          <ArrowUpRight size={16} aria-hidden />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                          <Lock size={14} aria-hidden />
                          {p.private}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
