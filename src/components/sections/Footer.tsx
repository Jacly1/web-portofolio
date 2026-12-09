"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/content/language";

export default function Footer() {
  const { t, lang } = useLanguage();
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString(lang === "id" ? "id-ID" : "en-US", {
        hour: "numeric",
        minute: "numeric",
        timeZone: "Asia/Jakarta",
      });
    const tick = () => setTime(fmt());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [lang]);

  return (
    <footer className="border-t border-line/40 px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>© {new Date().getFullYear()} Jacly Permana</span>
        <span>
          {t.footer.time} <span className="font-medium text-ink tabular-nums">{time || "--:--"}</span> WIB
        </span>
      </div>
    </footer>
  );
}
