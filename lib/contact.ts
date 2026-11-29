// Formulaire de contact — envoi via Web3Forms (https://web3forms.com).
//
// Remplace EmailJS + Gmail, dont l'autorisation Google avait expiré en silence
// (tous les envois échouaient depuis fin octobre 2026). Web3Forms n'utilise
// qu'une clé d'accès : rien qui expire côté Google.
//
// La clé d'accès Web3Forms est *publique* par conception (elle ne permet que
// d'envoyer vers l'adresse enregistrée chez Web3Forms).
export const CONTACT_CONFIG = {
  WEB3FORMS_ACCESS_KEY:
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "5993143b-064f-4a89-a9dd-823ad7f72403",
  // Adresse affichée au visiteur en secours (lien mailto) si l'envoi échoue.
  CONTACT_EMAIL: "go@shrtcut.ai",
};
