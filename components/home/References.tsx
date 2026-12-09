import { useTranslations } from "next-intl";

import SectionIntro from "@/components/home/SectionIntro";

const PROJECTS = ["metpark", "lovoice", "solaar"] as const;

/** Section « Références » : trois projets récents, en cartes. */
const References = () => {
  const t = useTranslations("references");

  return (
    <section id="references" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionIntro label={t("sectionTitle")} title={t("title")} className="mb-16" />

      <div className="grid gap-6 md:grid-cols-3">
        {PROJECTS.map((id) => (
          <article key={id} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-8">
            <span className="font-mono text-xs tracking-[0.08em] text-stone uppercase">{t(`items.${id}.sector`)}</span>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em]">{t(`items.${id}.name`)}</h3>
              {t.raw(`items.${id}.live`) === true && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-xs text-ink">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
                  {t("live")}
                </span>
              )}
            </div>
            <p className="leading-relaxed text-stone-dark">{t(`items.${id}.desc`)}</p>
            <p className="mt-auto border-t border-line pt-4 font-mono text-[13px] text-stone">
              {t(`items.${id}.timeline`)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default References;
