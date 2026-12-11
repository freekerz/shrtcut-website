import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import Footer from "@/components/home/Footer";
import Header from "@/components/home/Header";
import SectionIntro from "@/components/home/SectionIntro";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "securityPage" });
  return pageMetadata({ locale, path: "/securite", title: t("meta.title"), description: t("meta.description") });
}

type Flaw = { name: string; tech: string; what: string; case: string; fix: string; question: string };

// Sources vérifiées (décembre 2026). Toute nouvelle affirmation doit être sourcée ici.
const ANSSI_URL = "https://cyber.gouv.fr/actualites/synthese-de-la-menace-sur-lia-generative-face-aux-attaques-informatiques/";
const SOURCES = [
  { label: "ANSSI — Synthèse de la menace sur l'IA générative face aux attaques informatiques (2026)", url: ANSSI_URL },
  { label: "OWASP Top 10:2025 — A01 Broken Access Control", url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/" },
  { label: "KrebsOnSecurity — USPS Site Exposed Data on 60 Million Users (2018)", url: "https://krebsonsecurity.com/2018/11/usps-site-exposed-data-on-60-million-users/" },
  { label: "KrebsOnSecurity — First American Financial Pays Farcical $500K Fine (2021)", url: "https://krebsonsecurity.com/2021/06/first-american-financial-pays-farcical-500k-fine/" },
  { label: "ICO — TalkTalk cyber attack: how the ICO investigation unfolded", url: "https://ico.org.uk/about-the-ico/media-centre/talktalk-cyber-attack-how-the-ico-investigation-unfolded" },
  { label: "FTC — Uber Agrees to Expanded Settlement with FTC (2018)", url: "https://www.ftc.gov/news-events/news/press-releases/2018/04/uber-agrees-expanded-settlement-ftc-related-privacy-security-claims" },
];

export default async function SecuritePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("securityPage");
  const tHome = await getTranslations("securite");
  const intro = t.raw("intro") as string[];
  const flaws = t.raw("flaws") as Flaw[];
  const points = tHome.raw("points") as string[];

  const label = "font-mono text-xs tracking-[0.08em] text-stone uppercase";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header onHome={false} />
      <main>
        {/* Intro : la nouvelle donne */}
        <section className="mx-auto max-w-7xl px-6 pt-36 pb-20 md:pt-44 md:pb-28">
          <p className="mb-6 font-mono text-[13px] tracking-[0.08em] text-stone uppercase">{t("kicker")}</p>
          <h1 className="max-w-5xl font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-[80px]">
            {t("title")}
          </h1>
          <div className="mt-10 flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-stone-dark md:text-xl">
            {intro.map((p, i) => (
              <p key={i} className={i === 1 ? "border-l-2 border-signal pl-5 text-ink" : ""}>
                {p}
              </p>
            ))}
            <a
              href={ANSSI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start font-mono text-sm text-stone underline underline-offset-4 hover:text-ink"
            >
              {t("anssiLink")} ↗
            </a>
          </div>
        </section>

        {/* Trois failles */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
            <SectionIntro label={t("flawsLabel")} title={t("flawsTitle")} intro={t("flawsIntro")} className="mb-16" />

            <ol className="flex flex-col gap-8">
              {flaws.map((flaw, i) => (
                <li key={flaw.name} className="grid gap-8 rounded-3xl border border-line bg-paper p-8 md:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
                  <div className="flex flex-col gap-5">
                    <p className="font-mono text-sm text-signal-text">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.03em] md:text-4xl">{flaw.name}</h3>
                    <p className={label}>{flaw.tech}</p>
                    <div>
                      <h4 className={`mb-2 ${label}`}>{t("labels.what")}</h4>
                      <p className="leading-relaxed text-stone-dark">{flaw.what}</p>
                    </div>
                    <div className="mt-auto rounded-2xl bg-ink p-6 text-paper">
                      <h4 className="mb-2 font-mono text-xs tracking-[0.08em] text-paper/60 uppercase">{t("labels.question")}</h4>
                      <p className="font-display text-xl leading-snug font-bold tracking-[-0.01em]">{flaw.question}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div className="rounded-2xl border border-line bg-surface p-6">
                      <h4 className={`mb-2 ${label}`}>{t("labels.case")}</h4>
                      <p className="leading-relaxed text-stone-dark">{flaw.case}</p>
                    </div>
                    <div className="rounded-2xl border border-line bg-surface p-6">
                      <h4 className={`mb-2 ${label}`}>{t("labels.fix")}</h4>
                      <p className="leading-relaxed text-stone-dark">{flaw.fix}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Notre façon de travailler */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-2 lg:gap-16">
          <SectionIntro label={t("proofLabel")} title={t("proofTitle")} intro={t("proofIntro")} />
          <ul className="flex flex-col">
            {points.map((point) => (
              <li key={point} className="flex gap-4 border-b border-line py-5 text-lg leading-relaxed">
                <span aria-hidden="true" className="font-mono text-signal-text">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Appel à l'action */}
        <section className="mx-auto max-w-7xl px-6 pb-24 md:pb-32">
          <div className="grid gap-8 rounded-3xl bg-ink p-8 text-paper md:p-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <h2 className="font-display text-5xl leading-none font-extrabold tracking-[-0.04em] md:text-7xl">
                {t("ctaTitle")}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/85">{t("ctaText")}</p>
            </div>
            <div className="flex flex-col gap-4 lg:items-start">
              <a
                href={`/${locale}?offre=audit#contact`}
                data-umami-event="cta-audit"
                data-umami-event-location="page-securite"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-7 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                {t("ctaButton")} <span aria-hidden="true" className="text-signal-text">→</span>
              </a>
              <p className="text-sm leading-relaxed text-paper/65">{t("ctaNote")}</p>
            </div>
          </div>
        </section>

        {/* Sources */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <h2 className={`mb-4 ${label}`}>{t("sourcesTitle")}</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-stone underline underline-offset-4 hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
