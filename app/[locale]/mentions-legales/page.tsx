import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import Logo from "@/components/Logo";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legalNotice" });
  return pageMetadata({
    locale,
    path: "/mentions-legales",
    title: `${t("title")} — Shrtcut`,
  });
}

const SECTIONS = [
  "companyDetails",
  "hosting",
  "intellectualProperty",
  "dataProtection",
] as const;

export default async function MentionsLegalesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("legalNotice");

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-stone transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          <Logo className="text-2xl text-ink" />
        </Link>

        <h1 className="mb-10 font-display text-4xl font-extrabold tracking-[-0.03em] md:text-6xl">{t("title")}</h1>

        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section key={section}>
              <h2 className="mb-3 font-display text-2xl font-bold tracking-[-0.02em]">{t(`${section}.title`)}</h2>
              <div className="whitespace-pre-line leading-relaxed text-stone-dark">
                {t(`${section}.content`)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
