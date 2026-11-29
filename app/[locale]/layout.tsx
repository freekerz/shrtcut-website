import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import localFont from "next/font/local";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { pageMetadata, SITE_URL } from "@/lib/seo";

import "../globals.css";

// ID de mesure GA4 (repris de l'ancien index.html du site Vite).
const GA_ID = "G-FZPDLKGZXS";

// Polices embarquées dans le repo (app/fonts, licence SIL OFL, via Fontsource)
// plutôt que next/font/google : aucun téléchargement chez Google au build,
// qui échouait de façon intermittente sur le builder Gandi.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2", // police variable 100–900
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const shadowsIntoLight = localFont({
  src: "../fonts/shadows-into-light-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-shadows-into-light",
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
    icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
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
        className={`${inter.variable} ${shadowsIntoLight.variable} antialiased`}
      >
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
      <GoogleAnalytics gaId={GA_ID} />
    </html>
  );
}
