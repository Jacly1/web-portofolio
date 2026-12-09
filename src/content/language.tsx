"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translations, type Dict, type Lang } from "./translations";

const STORAGE_KEY = "jacly-portfolio-lang";
const EVENT = "jacly-lang-change";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggleLang: () => void; t: Dict };
const LanguageContext = createContext<Ctx | null>(null);

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    /* penyimpanan tidak tersedia */
  }
  return "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server dan hidrasi awal selalu "id"; klien lalu membaca pilihan tersimpan.
  const lang = useSyncExternalStore(subscribe, getSnapshot, () => "id" as Lang);

  const setLang = useCallback((l: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* abaikan */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang(lang === "id" ? "en" : "id"),
      t: translations[lang] as Dict,
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage harus di dalam LanguageProvider");
  return ctx;
}
