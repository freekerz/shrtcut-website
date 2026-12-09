import { useTranslations } from "next-intl";

import SectionIntro from "@/components/home/SectionIntro";

type OfferId = "audit" | "sprint" | "build" | "run";

const bullet = <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-signal" />;

/**
 * Carte d'offre. Textes dans `offres.items.<id>`.
 * - `dark` : l'Audit express (seule offre avec un prix affiché), carte encre.
 * - `wide` : Build et RUN, carte horizontale pleine largeur (texte à gauche,
 *   contenu de l'offre à droite) pour éviter les longues colonnes vides.
 * - `path` : libellé de situation affiché en haut de carte (étape « Démarrer »).
 */
function OfferCard({
  id,
  dark = false,
  wide = false,
  path,
}: {
  id: OfferId;
  dark?: boolean;
  wide?: boolean;
  path?: string;
}) {
  const t = useTranslations("offres");
  const includes = t.raw(`items.${id}.includes`) as string[];

  const muted = dark ? "text-paper/65" : "text-stone";
  const body = dark ? "text-paper/90" : "text-stone-dark";
  const label = `font-mono text-xs tracking-[0.08em] uppercase ${muted}`;

  const header = (
    <div>
      {path && <p className={`mb-5 ${label} ${dark ? "text-paper/80" : "text-ink"}`}>{path}</p>}
      <h4 className="font-display text-3xl font-extrabold tracking-[-0.03em] md:text-[34px]">{t(`items.${id}.name`)}</h4>
      <p className={`mt-2 text-lg leading-snug ${dark ? "text-paper" : "text-ink"}`}>{t(`items.${id}.tagline`)}</p>
    </div>
  );

  const forWho = (
    <div>
      <h5 className={`mb-2 ${label}`}>{t("labels.forWho")}</h5>
      <p className={`leading-relaxed ${body}`}>{t(`items.${id}.forWho`)}</p>
    </div>
  );

  const includesList = (
    <div>
      <h5 className={`mb-3 ${label}`}>{t("labels.includes")}</h5>
      <ul className="flex flex-col gap-2.5">
        {includes.map((item) => (
          <li key={item} className={`flex gap-3 leading-relaxed ${body}`}>
            {bullet}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const terms = (
    <dl className={`grid grid-cols-2 gap-6 border-t pt-6 ${dark ? "border-paper/15" : "border-line"}`}>
      {(["price", "delay"] as const).map((key) => (
        <div key={key}>
          <dt className={label}>{t(`labels.${key}`)}</dt>
          <dd className={`mt-1 font-display font-extrabold tracking-[-0.02em] ${dark ? "text-3xl" : "text-xl"}`}>
            {t(`items.${id}.${key}`)}
          </dd>
          {t.has(`items.${id}.${key}Note`) && (
            <dd className={`mt-1 text-sm leading-relaxed ${muted}`}>{t(`items.${id}.${key}Note`)}</dd>
          )}
        </div>
      ))}
    </dl>
  );

  const cta = (
    <a
      href="#contact"
      data-umami-event="cta-contact"
      data-umami-event-location={`offre-${id}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold transition-transform hover:-translate-y-0.5 ${
        dark ? "bg-paper text-ink" : "bg-ink text-paper"
      } ${wide ? "self-start" : "w-full"}`}
    >
      {t(`items.${id}.cta`)}
      <span aria-hidden="true" className={dark ? "text-signal-text" : "text-signal"}>
        →
      </span>
    </a>
  );

  const shell = `scroll-mt-24 rounded-3xl border p-8 md:p-10 ${
    dark ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink"
  }`;

  if (wide) {
    return (
      <article id={id} className={`grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 ${shell}`}>
        <div className="flex flex-col gap-7">
          {header}
          {forWho}
          <div className="mt-auto flex flex-col gap-6">
            {terms}
            {cta}
          </div>
        </div>
        <div className="rounded-2xl bg-paper p-6 md:p-8">{includesList}</div>
      </article>
    );
  }

  return (
    <article id={id} className={`flex h-full flex-col gap-7 ${shell}`}>
      {header}
      {forWho}
      {includesList}
      <div className="mt-auto flex flex-col gap-6 pt-2">
        {terms}
        {cta}
      </div>
    </article>
  );
}

/** Une étape du parcours : rail (numéro + nom) à gauche, offres à droite. */
function Stage({ step, id, children }: { step: string; id: "start" | "build" | "run"; children: React.ReactNode }) {
  const t = useTranslations("offres.stages");
  return (
    <li className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[220px_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="font-mono text-sm text-signal-text">{step}</p>
        <h3 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em]">{t(`${id}.title`)}</h3>
        <p className="mt-2 max-w-xs text-stone">{t(`${id}.desc`)}</p>
      </div>
      <div>{children}</div>
    </li>
  );
}

/**
 * Section « Nos offres » : un parcours en 3 étapes.
 * 01 Démarrer (Audit express OU Sprint produit) → 02 Construire (Build) →
 * 03 Faire vivre (RUN sécurisé, où mènent les deux parcours).
 */
const Offres = () => {
  const t = useTranslations("offres");

  return (
    <section id="offres" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:py-32">
      <SectionIntro label={t("sectionTitle")} title={t("title")} intro={t("subtitle")} className="mb-16" />

      <ol className="flex flex-col gap-16">
        <Stage step="01" id="start">
          <div className="grid items-stretch gap-6 md:grid-cols-2">
            <OfferCard id="audit" dark path={t("paths.existing")} />
            <OfferCard id="sprint" path={t("paths.new")} />
          </div>
        </Stage>
        <Stage step="02" id="build">
          <OfferCard id="build" wide />
        </Stage>
        <Stage step="03" id="run">
          <OfferCard id="run" wide />
        </Stage>
      </ol>
    </section>
  );
};

export default Offres;
