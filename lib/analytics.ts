// Analytics sans cookie — Umami Cloud (https://umami.is), région UE.
//
// Umami ne dépose aucun cookie et ne stocke aucune donnée personnelle : pas de
// bandeau de consentement nécessaire. Remplace Google Analytics 4.
//
// Événements suivis (noms à retrouver dans Umami > Events) :
//   - data-umami-event="..." posé directement sur les liens (clics CTA) ;
//   - trackEvent() pour ce qui se passe en JS (formulaire de contact).
// Les UTM des liens d'emailing (utm_source, utm_campaign…) sont lus
// automatiquement par Umami : rien à coder.

// L'ID du site est public par conception (visible dans le HTML).
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "89b3dd09-b205-443f-a930-59127279b3fe";
export const UMAMI_SCRIPT_URL = "https://cloud.umami.is/script.js";
// Ne compte que la prod : les visites en local / préproduction sont ignorées.
export const UMAMI_DOMAINS = "shrtcut.ai,www.shrtcut.ai";

type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void };
  }
}

/** Envoie un événement Umami (sans effet si le script est absent ou bloqué). */
export function trackEvent(event: string, data?: EventData) {
  try {
    window.umami?.track(event, data);
  } catch {
    // L'analytics ne doit jamais casser le site.
  }
}
