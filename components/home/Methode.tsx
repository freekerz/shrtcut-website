import { useTranslations } from "next-intl";

import SectionIntro from "@/components/home/SectionIntro";

const STEP_COUNT = 4;

/** Section « Comment on travaille » : 4 étapes, du premier échange au RUN. */
const Methode = () => {
  const t = useTranslations("methode");

  return (
    <section id="methode" className="scroll-mt-20 border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionIntro label={t("sectionTitle")} title={t("title")} className="mb-16" />

        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {Array.from({ length: STEP_COUNT }).map((_, index) => (
            <li key={index} className="flex flex-col gap-3 border-t-2 border-ink pt-6">
              <span className="font-mono text-sm text-signal-text">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{t(`steps.${index}.title`)}</h3>
              <p className="leading-relaxed text-stone">{t(`steps.${index}.desc`)}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col gap-2 rounded-2xl bg-paper p-8 md:flex-row md:items-baseline md:gap-6">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{t("afterTitle")}</h3>
          <p className="text-lg text-stone-dark">{t("afterDescription")}</p>
        </div>
      </div>
    </section>
  );
};

export default Methode;
