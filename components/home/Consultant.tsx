import { useTranslations } from "next-intl";
import Image from "next/image";

import SectionIntro from "@/components/home/SectionIntro";
import davidPhoto from "@/public/david-lascombe.webp";

/** Présentation du fondateur, juste après le hero. */
const Consultant = () => {
  const t = useTranslations("consultant");
  const diplomas = t.raw("diplomas") as string[];
  const expertise = t.raw("expertise") as string[];

  const lists = [
    { label: t("labels.education"), items: diplomas },
    { label: t("labels.experience"), items: expertise },
  ];

  return (
    <section id="consultant" className="scroll-mt-20 border-y border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[180px_1fr] md:gap-16">
        <div className="flex flex-col gap-4">
          <div className="aspect-square w-36 overflow-hidden rounded-2xl border border-line bg-paper md:w-full">
            <Image
              src={davidPhoto}
              alt={t("name")}
              width={180}
              height={180}
              sizes="180px"
              placeholder="blur"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-[-0.02em]">{t("name")}</p>
            <p className="text-sm text-stone">{t("role")}</p>
            <a
              href={t("linkedin")}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="linkedin"
              className="mt-2 inline-block font-semibold text-signal-text underline-offset-4 hover:underline"
            >
              LinkedIn →
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <SectionIntro label={t("sectionTitle")} title={t("name")} intro={t("intro")} />

          <div className="grid gap-8 sm:grid-cols-2">
            {lists.map(({ label, items }) => (
              <div key={label}>
                <h3 className="mb-3 font-mono text-xs tracking-[0.08em] text-stone uppercase">{label}</h3>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-stone-dark">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-line pt-8">
            <h3 className="mb-3 font-mono text-xs tracking-[0.08em] text-stone uppercase">{t("labels.clients")}</h3>
            <p className="leading-relaxed text-stone-dark">{t("clientsText")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consultant;
