/**
 * En-tête de section commun : étiquette mono + titre display + intro optionnelle.
 * `as` garde la hiérarchie : h2 pour le titre de section (l'étiquette est un p).
 */
export default function SectionIntro({
  label,
  title,
  intro,
  className = "",
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="mb-4 font-mono text-[13px] uppercase tracking-[0.08em] text-stone">{label}</p>
      <h2 className="font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-ink md:text-5xl lg:text-[56px]">
        {title}
      </h2>
      {intro && <p className="mt-6 text-lg leading-relaxed text-stone md:text-xl">{intro}</p>}
    </div>
  );
}
