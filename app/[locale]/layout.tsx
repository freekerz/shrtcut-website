import type { Metadata } from "next";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";

import { routing } from "@/i18n/routing";
import { UMAMI_DOMAINS, UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from "@/lib/analytics";
import { pageMetadata, SITE_URL } from "@/lib/seo";

import "../globals.css";

// Polices embarquées dans le repo (app/fonts, licence SIL OFL, via Fontsource)
// plutôt que next/font/google : aucun téléchargement chez Google au build,
// qui échouait de façon intermittente sur le builder Gandi.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2", // police variable 100–900
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

// Titres : Bricolage Grotesque (variable, axes opsz + wght 200–800).
const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-opsz-normal.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
});

// Étiquettes et détails : JetBrains Mono (variable 100–800).
const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// Pré-rend les deux locales au build (SSG).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    // Métadonnées de la home (canonical + hreflang + OpenGraph + Twitter).
    // Les pages enfants (estimation, mentions-legales) redéfinissent les leurs.
    ...pageMetadata({
      locale,
      path: "",
      title: t("title"),
      description: t("description"),
    }),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Active le rendu statique pour ce segment.
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body
        className={`${inter.variable} ${bricolage.variable} ${jetbrains.variable} bg-paper text-ink antialiased`}
      >
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {/* Analytics sans cookie (Umami Cloud) — voir lib/analytics.ts */}
        {UMAMI_WEBSITE_ID && (
          <Script
            src={UMAMI_SCRIPT_URL}
            data-website-id={UMAMI_WEBSITE_ID}
            data-domains={UMAMI_DOMAINS}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
