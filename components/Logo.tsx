/**
 * Logo Shrtcut : mot-symbole « shrtcut » + underscore orange (le curseur).
 * Purement typographique, il hérite de la couleur du texte (encre sur papier,
 * papier sur fond encre) ; seul l'underscore porte la couleur signal.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-[-0.04em] ${className}`}>
      shrtcut<span className="text-signal">_</span>
    </span>
  );
}
