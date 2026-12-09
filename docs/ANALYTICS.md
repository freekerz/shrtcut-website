# Analytics — Umami Cloud (sans cookie)

Code : `lib/analytics.ts` (script chargé dans `app/[locale]/layout.tsx`).
Aucun cookie, aucune donnée personnelle → pas de bandeau de consentement.
Seul le domaine de prod (`shrtcut.ai`) est compté : le local n'apparaît pas.

## Événements suivis

| Événement | Quand | Propriété |
|---|---|---|
| `cta-contact` | clic sur un bouton menant au formulaire | `location` : `header`, `header-mobile`, `offre-audit`, `offre-sprint`, `offre-build`, `offre-run` |
| `cta-audit` / `cta-sprint` | clic sur les 2 boutons du hero | `location` : `hero` |
| `linkedin` | clic sur le LinkedIn du consultant | — |
| `contact-start` | premier caractère saisi dans le formulaire | — |
| `contact-submit` | formulaire envoyé avec succès (**conversion**) | `offer` : offre choisie |
| `contact-error` | échec d'envoi | — |
| `contact-mailto-fallback` | clic sur le lien mailto de secours | — |

Aucune donnée saisie (nom, email, message) n'est envoyée à Umami.

## Liens de la campagne emailing : UTM obligatoires

Sans UTM, un clic depuis un client mail arrive souvent en « trafic direct » et
la campagne devient invisible. Chaque lien de l'email doit suivre ce modèle :

```
https://shrtcut.ai/fr?utm_source=<outil>&utm_medium=email&utm_campaign=<campagne>&utm_content=<lien>
```

- `utm_source` : l'outil d'envoi ou la liste, ex. `brevo`, `lemlist`
- `utm_medium` : toujours `email`
- `utm_campaign` : un nom stable, ex. `campagne-2026-12` (même valeur dans tous les emails de la campagne)
- `utm_content` : quel lien dans l'email, ex. `bouton-principal`, `lien-signature`, `relance-1`
- Tout en minuscules, sans espaces ni accents. Pointer vers `/fr` (ou `/en`) directement pour éviter une redirection.
- Pour envoyer directement au formulaire : ajouter `#contact` **à la fin**, après les UTM.

Ne jamais mettre l'email ou l'ID du destinataire dans l'URL (donnée personnelle).
Le « qui a cliqué » se lit dans l'outil d'emailing, pas dans Umami.

## À configurer dans Umami (une fois)

1. **Goals** : `contact-submit` (event) → taux de conversion global et par UTM.
2. **Funnel** : `/fr` (page vue) → `cta-contact` → `contact-start` → `contact-submit`.
3. **UTM report** filtré sur `utm_medium = email` pour lire la campagne.
4. Dans le tableau de bord, le filtre `utm_campaign = <campagne>` s'applique à toutes les vues
   (pages, pays, appareils, événements).
