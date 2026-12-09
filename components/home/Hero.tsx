import { useTranslations } from "next-intl";

/**
 * Hero. `hero.tagline` contient <strong><em> : la partie forte est rendue en
 * « coup de marqueur » orange. Les deux CTA mènent aux deux parcours de la
 * section offres : #audit (appli existante) et #sprint (nouveau service).
 */
const Hero = () => {
  const t = useTranslations();

  const ctas = [
    { href: "#audit", event: "cta-audit", key: "ctaExisting", primary: true },
    { href: "#sprint", event: "cta-sprint", key: "ctaNew", primary: false },
  ] as const;

  return (
    <section id="top" className="mx-auto max-w-7xl px-6 pt-36 pb-24 md:pt-44 md:pb-32">
      <h1 className="max-w-5xl font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] text-ink sm:text-6xl lg:text-[84px]">
        {t.rich("hero.tagline", {
          strong: (chunks) => <span className="marker">{chunks}</span>,
          em: (chunks) => <>{chunks}</>,
        })}
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone md:text-xl">{t("hero.subtitle")}</p>

      <p className="mt-12 mb-4 font-mono text-[13px] tracking-[0.08em] text-stone uppercase">{t("hero.startLabel")}</p>
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {ctas.map(({ href, event, key, primary }) => (
          <a
            key={key}
            href={href}
            data-umami-event={event}
            data-umami-event-location="hero"
            className={`flex flex-col gap-2 rounded-2xl border border-ink p-6 transition-transform hover:-translate-y-0.5 ${
              primary ? "bg-ink text-paper" : "bg-transparent text-ink"
            }`}
          >
            <span className={`font-mono text-xs tracking-[0.08em] uppercase ${primary ? "text-paper/70" : "text-stone"}`}>
              {t(`hero.${key}.category`)}
            </span>
            <span className="flex items-center justify-between gap-3 font-display text-2xl font-bold tracking-[-0.02em]">
              {t(`hero.${key}.promise`)}
              <span aria-hidden="true" className={primary ? "text-signal" : "text-signal-text"}>
                →
              </span>
            </span>
            <span className={`text-sm leading-relaxed ${primary ? "text-paper/75" : "text-stone"}`}>
              {t(`hero.${key}.tooltip`)}
            </span>
          </a>
        ))}
      </div>

      <p className="mt-5 max-w-3xl text-stone">
        {t.rich("hero.next", {
          link: (chunks) => (
            <a href="#offres" className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-text">
              {chunks}
            </a>
          ),
        })}
      </p>

      <a
        href="#consultant"
        className="mt-12 inline-flex items-center gap-2 font-mono text-sm text-stone transition-colors hover:text-ink"
      >
        {t("hero.who")} <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
};

export default Hero;
