"use client";

import { Briefcase, Camera, Code2, Mail, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "@/content/language";
import { Reveal } from "../Reveal";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const links = [
    { icon: Briefcase, label: "LinkedIn", href: "https://www.linkedin.com/in/jacly-permana/" },
    { icon: Code2, label: "GitHub", href: "https://github.com/Jacly1" },
    { icon: Camera, label: "Instagram", href: "https://instagram.com/jacly_p" },
    { icon: MessageCircle, label: c.whatsapp, href: "https://wa.me/6285828325550" },
  ];

  return (
    <section id="contact" className="px-5 py-24 md:py-32">
      <Reveal className="glass mx-auto max-w-3xl rounded-[2rem] px-6 py-14 text-center md:px-12">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
          {c.title} <span className="text-accent">{c.titleAccent}</span>
        </h2>
        <p className="mt-5 text-lg text-muted text-balance">{c.subtitle}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} aria-hidden />
          {c.location}
        </p>

        <div className="mt-10">
          <a
            href="mailto:permanajacly@gmail.com"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-medium text-white transition-colors hover:bg-accent-strong"
          >
            <Mail size={18} aria-hidden />
            {c.email}
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 glass-soft rounded-full px-5 text-sm font-medium transition-colors hover:bg-accent/15"
              >
                <Icon size={16} aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          permanajacly@gmail.com · +62 858 2832 5550
        </p>
      </Reveal>
    </section>
  );
}
