import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import FootBar from "@/components/FootBar";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/data/site";
import { remembers } from "@/data/remembers";
/* The cookie, up and down, and the bar at the foot: copied unchanged from my-template patterns/the-cookie and
   patterns/up-and-down. Their colours are set at the end of globals.css. */
import "./cookie.css";
import "../styles/nav.css";
import "../styles/bar.css";
import "./globals.css";

/* Both typefaces are downloaded once, when the site is built, and then served
   from this site itself. A visitor's browser never asks another server for them. */
const display = Newsreader({
  variable: "--font-display-face",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const text = Hanken_Grotesk({
  variable: "--font-text-face",
  subsets: ["latin"],
  display: "swap",
});

/* The tab icon is the placeholder feather, light or dark by the device: one SVG holding both, and a 32 px
   pair for browsers that take a picture. A phone's home screen shows the feather on plum, with its gold
   shaft (Heather's answer of 14 December 2026: plum). All are this site's own files, in public/. The bookmark
   tab icon that came before (a ribbon in the tone's tint and primary, written into the page) is retired. */

export const metadata: Metadata = {
  title: site.ready ? { default: site.name, template: `%s | ${site.name}` } : site.organisation,
  description: site.ready ? site.tagline || site.name : site.holding.title,
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: "/marks/feather-light-or-dark.svg", type: "image/svg+xml" },
      { url: "/marks/feather-light-32.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/marks/feather-dark-32.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
};

/* The colour family, handed to the stylesheet as six values. */
const tone = {
  "--tone-primary": site.tone.primary,
  "--tone-deep": site.tone.deep,
  "--tone-mid": site.tone.mid,
  "--tone-tint": site.tone.tint,
  "--tone-on-dark": site.tone.onDark,
  "--tone-on-dark-soft": site.tone.onDarkSoft,
} as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={site.language} className={`${display.variable} ${text.variable} antialiased`} style={tone}>
      <head>
        {/* The cookie in the corner: what this site keeps on a device (nothing), from src/data/remembers.ts. */}
        <script dangerouslySetInnerHTML={{ __html: `window.REMEMBERS=${JSON.stringify(remembers)};` }} />
      </head>
      <body className="relative flex min-h-svh flex-col bg-ground text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-10 focus:bg-ground focus:px-3 focus:py-2"
        >
          {site.ui.skip}
        </a>
        <div className="ribbon-rail" aria-hidden="true">
          <div className="frame">
            <span className="ribbon" />
          </div>
        </div>
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <FootBar />
        <Script src="/nav/nav.js" strategy="afterInteractive" data-into=".foot-bar" data-line=".foot-bar" />
        <Script src="/cookie/cookie.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
