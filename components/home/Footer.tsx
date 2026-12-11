import { useLocale, useTranslations } from "next-intl";

import Logo from "@/components/Logo";
import { Link } from "@/i18n/navigation";

const OFFERS = ["audit", "sprint", "build", "run"] as const;

const Footer = () => {
  const t = useTranslations();
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const heading = "mb-4 font-mono text-xs tracking-[0.08em] text-paper/60 uppercase";
  const link = "text-sm text-paper/80 transition-colors hover:text-paper";

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo className="text-3xl" />
            <p className="mt-4 text-sm leading-relaxed text-paper/70">
              {t.rich("hero.tagline", {
                strong: (chunks) => <>{chunks}</>,
                em: (chunks) => <>{chunks}</>,
              })}
            </p>
          </div>

          <div>
            <h2 className={heading}>{t("footer.offers")}</h2>
            <ul className="flex flex-col gap-2">
              {OFFERS.map((id) => (
                <li key={id}>
                  <a href={`/${locale}#${id}`} className={link}>
                    {t(`offres.items.${id}.name`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>{t("footer.legalTitle")}</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/mentions-legales" className={link}>
                  {t("footer.legal")}
                </Link>
              </li>
              <li>
                <a href={`mailto:${t("footer.email")}`} className={link}>
                  {t("footer.email")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={heading}>{t("footer.companyTitle")}</h2>
            <p className="text-sm leading-relaxed whitespace-pre-line text-paper/80">{t("footer.location")}</p>
          </div>
        </div>

        <p className="mt-12 border-t border-paper/15 pt-6 font-mono text-xs text-paper/50">
          © {currentYear} Shrtcut — {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
