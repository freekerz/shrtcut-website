import { useLocale, useTranslations } from "next-intl";

import Logo from "@/components/Logo";
import LocaleSwitcher from "@/components/LocaleSwitcher";

/**
 * Header fixe. Ancres <a href="#..."> : fonctionnent sans JS, le défilement
 * doux est géré par `scroll-behavior: smooth` (globals.css).
 * `onHome` = false sur les sous-pages : les ancres pointent alors vers l'accueil.
 */
const Header = ({ onHome = true }: { onHome?: boolean }) => {
  const t = useTranslations();
  const locale = useLocale();
  const home = onHome ? "" : `/${locale}`;

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a href={`${home}#top`} aria-label="Shrtcut" className="text-ink">
          <Logo className="text-[26px]" />
        </a>

        <nav className="flex items-center gap-5 md:gap-7">
          <a href={`${home}#references`} className="hidden text-[15px] text-ink transition-colors hover:text-signal-text md:inline">
            {t("nav.caseStudies")}
          </a>
          <a href={`${home}#offres`} className="hidden text-[15px] text-ink transition-colors hover:text-signal-text md:inline">
            {t("header.offersLink")}
          </a>
          <a href={`${home}#methode`} className="hidden text-[15px] text-ink transition-colors hover:text-signal-text md:inline">
            {t("header.methodLink")}
          </a>
          <a href={`/${locale}/securite`} className="hidden text-[15px] text-ink transition-colors hover:text-signal-text md:inline">
            {t("header.securityLink")}
          </a>
          <a
            href={`${home}#contact`}
            data-umami-event="cta-contact"
            data-umami-event-location="header"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-paper transition-transform hover:-translate-y-0.5"
          >
            {t("cta.talkToConsultant")}
            <span aria-hidden="true" className="text-signal">→</span>
          </a>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
};

export default Header;
