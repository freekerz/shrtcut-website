import { useTranslations } from "next-intl";

import SectionIntro from "@/components/home/SectionIntro";

type OfferId = "audit" | "sprint" | "build" | "run";

/**
 * Carte d'offre. Textes dans `offres.items.<id>`. `highlight` = l'Audit express,
 * seule offre avec un prix affiché (carte encre). `wide` = le RUN, pleine largeur.
 */
function OfferCard({ id, highlight = false, wide = false }: { id: OfferId; highlight?: boolean; wide?: boolean }) {
  const t = useTranslations("offres");
  const includes = t.raw(`items.${id}.includes`) as string[];

  const muted = highlight ? "text-paper/70" : "text-stone";
  const body = highlight ? "text-paper/90" : "text-stone-dark";
  const label = `mb-3 font-mono text-xs tracking-[0.08em] uppercase ${muted}`;

  return (
    <article
      id={id}
      className={`flex scroll-mt-24 flex-col rounded-2xl border p-8 md:p-10 ${
        highlight ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink"
      }`}
    >
      <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em]">{t(`items.${id}.name`)}</h3>
      <p className={`mt-2 text-lg ${highlight ? "text-paper" : "text-ink"}`}>{t(`items.${id}.tagline`)}</p>

      <div className={`mt-8 ${wide ? "grid gap-8 md:grid-cols-2 md:gap-12" : "flex flex-col gap-6"}`}>
        <div>
          <h4 className={label}>{t("labels.forWho")}</h4>
          <p className={`leading-relaxed ${body}`}>{t(`items.${id}.forWho`)}</p>
        </div>
        <div>
          <h4 className={label}>{t("labels.includes")}</h4>
          <ul className={`gap-2 ${wide ? "grid sm:grid-cols-2 sm:gap-x-6" : "flex flex-col"}`}>
            {includes.map((item) => (
              <li key={item} className={`flex gap-3 leading-relaxed ${body}`}>
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-8">
        <dl
          className={`mb-6 grid gap-6 border-t pt-6 sm:grid-cols-2 ${highlight ? "border-paper/20" : "border-line"}`}
        >
          <div>
            <dt className={`font-mono text-xs tracking-[0.08em] uppercase ${muted}`}>{t("labels.price")}</dt>
            <dd className={`mt-1 font-display font-extrabold tracking-[-0.02em] ${highlight ? "text-3xl" : "text-xl"}`}>
              {t(`items.${id}.price`)}
            </dd>
            <dd className={`mt-1 text-sm leading-relaxed ${muted}`}>{t(`items.${id}.priceNote`)}</dd>
          </div>
          <div>
            <dt className={`font-mono text-xs tracking-[0.08em] uppercase ${muted}`}>{t("labels.delay")}</dt>
            <dd className={`mt-1 font-display font-extrabold tracking-[-0.02em] ${highlight ? "text-3xl" : "text-xl"}`}>
              {t(`items.${id}.delay`)}
            </dd>
            {t.has(`items.${id}.delayNote`) && (
              <dd className={`mt-1 text-sm leading-relaxed ${muted}`}>{t(`items.${id}.delayNote`)}</dd>
            )}
          </div>
        </dl>

        <a
          href="#contact"
          data-umami-event="cta-contact"
          data-umami-event-location={`offre-${id}`}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold transition-transform hover:-translate-y-0.5 ${
            highlight ? "bg-paper text-ink" : "bg-ink text-paper"
          } ${wide ? "sm:w-auto" : ""}`}
        >
          {t(`items.${id}.cta`)}
          <span aria-hidden="true" className={highlight ? "text-signal-text" : "text-signal"}>→</span>
        </a>
      </div>
    </article>
  );
}

/** Libellé d'un parcours (« Vous avez déjà une application », etc.). */
function PathLabel({ step, children }: { step: string; children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 font-mono text-[13px] tracking-[0.06em] text-ink uppercase">
      <span className="text-signal-text">{step}</span>
      {children}
    </p>
  );
}

/**
 * Section « Nos offres » : deux parcours (application existante / nouveau
 * service) qui se rejoignent sur le RUN sécurisé.
 */
const Offres = () => {
  const t = useTranslations("offres");

  return (
    <section id="offres" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionIntro label={t("sectionTitle")} title={t("title")} intro={t("subtitle")} className="mb-16" />

      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="flex flex-col">
          <PathLabel step="A">{t("paths.existing")}</PathLabel>
          <OfferCard id="audit" highlight />
        </div>
        <div className="flex flex-col">
          <PathLabel step="B">{t("paths.new")}</PathLabel>
          <div className="flex flex-col gap-8">
            <OfferCard id="sprint" />
            <OfferCard id="build" />
          </div>
        </div>
      </div>

      <div className="my-12 flex flex-col items-center gap-3" aria-hidden="true">
        <span className="h-12 border-l-2 border-dashed border-signal" />
      </div>
      <PathLabel step="A + B">{t("paths.run")}</PathLabel>
      <OfferCard id="run" wide />
    </section>
  );
};

export default Offres;
