import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { LanguageProvider } from "@/content/language";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const clash = localFont({
  src: "./fonts/ClashGrotesk-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
});

const title = "Jacly Permana — Fullstack Developer, System Analyst & UI/UX Designer";
const description =
  "Portofolio Jacly Permana: Fullstack Developer, System Analyst, dan UI/UX Designer, spesialis web dengan Laravel dan WordPress.";

export const metadata: Metadata = {
  metadataBase: new URL("https://web-portofolio.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/assets/Web-akunaja.png"] },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/favicon.png" },
  manifest: "/manifest.json",
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fbfbfd" }, { media: "(prefers-color-scheme: dark)", color: "#000000" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${inter.variable} ${clash.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("jacly-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <div className="ambient" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
