import { useLocale, useTranslations } from "next-intl";

import SectionIntro from "@/components/home/SectionIntro";

/** Section « Sécurité » : ce qui est inclus dans l'audit et le RUN. */
const Securite = () => {
  const t = useTranslations("securite");
  const points = t.raw("points") as string[];
  const tPage = useTranslations("securityPage");
  const locale = useLocale();

  return (
    <section id="securite" className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-6 py-24 md:py-32 lg:grid-cols-2 lg:gap-16">
      <SectionIntro label={t("sectionTitle")} title={t("title")} intro={t("intro")} />

      <div>
        <ul className="flex flex-col">
          {points.map((point) => (
            <li key={point} className="flex gap-4 border-b border-line py-5 text-lg leading-relaxed">
              <span aria-hidden="true" className="font-mono text-signal-text">✓</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-stone">{t("partner")}</p>
        <a
          href={`/${locale}/securite`}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-text"
        >
          {tPage("homeLink")} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
};

export default Securite;
