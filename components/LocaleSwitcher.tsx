"use client";

import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/**
 * Bascule FR <-> EN en conservant la route courante : on navigue vers une vraie
 * URL localisée, donc pré-rendue.
 */
export default function LocaleSwitcher() {
  const t = useTranslations();
  const pathname = usePathname();
  const params = useParams();

  const current = params.locale as string;
  const other = routing.locales.find((locale) => locale !== current)!;

  return (
    <Link
      href={pathname}
      locale={other}
      aria-label={t("header.changeLanguage")}
      className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[13px] text-stone transition-colors hover:border-ink hover:text-ink"
    >
      {t("nav.switchTo")}
    </Link>
  );
}
