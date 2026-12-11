"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { trackEvent } from "@/lib/analytics";
import { CONTACT_CONFIG } from "@/lib/contact";

type Status = "idle" | "sending" | "success";

const INITIAL = { name: "", email: "", phone: "", project: "", offerType: "" };

const ContactForm = () => {
  const t = useTranslations();
  const [formData, setFormData] = useState(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  // Reste affiché après un échec (même quand le bouton repasse à "idle") pour
  // que le visiteur ait toujours un moyen de nous joindre.
  const [sendFailed, setSendFailed] = useState(false);
  // Pour l'entonnoir Umami : "a commencé à remplir" -> "a envoyé".
  const [started, setStarted] = useState(false);

  // Pré-sélection de l'offre via ?offre=audit|sprint|build|run (ex. depuis la
  // page Sécurité). Lu au montage : la page reste statique.
  useEffect(() => {
    const offer = new URLSearchParams(window.location.search).get("offre");
    if (offer && ["audit", "sprint", "build", "run"].includes(offer)) {
      // Lecture unique de l'URL après hydratation (window absent au rendu statique).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData((d) => ({ ...d, offerType: t(`contact.form.offers.${offer}`) }));
    }
  }, [t]);

  // Lien mailto pré-rempli avec le message du visiteur, en secours si l'envoi échoue.
  const fallbackMailto = () => {
    const subject = `${t("contact.form.subject")} - ${formData.offerType || t("contact.form.generalRequest")}`;
    const body = [
      formData.project,
      "",
      `${formData.name} — ${formData.email}${formData.phone ? ` — ${formData.phone}` : ""}`,
    ].join("\n");
    return `mailto:${CONTACT_CONFIG.CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setSendFailed(false);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: CONTACT_CONFIG.WEB3FORMS_ACCESS_KEY,
          subject: `${t("contact.form.subject")} - ${formData.offerType || t("contact.form.generalRequest")}`,
          from_name: "Shrtcut.ai",
          name: formData.name,
          email: formData.email, // permet de répondre directement au prospect
          phone: formData.phone || t("contact.form.notProvided"),
          offer: formData.offerType || t("contact.form.notSpecified"),
          message: formData.project,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      if (!res.ok || !json?.success) {
        throw new Error(`Web3Forms error (HTTP ${res.status})`);
      }

      // Aucune donnée saisie n'est envoyée à l'analytics : seulement l'offre choisie.
      trackEvent("contact-submit", { offer: formData.offerType || "none" });
      setFormData(INITIAL);
      setStatus("success");
    } catch (error) {
      console.error("Error sending email:", error);
      trackEvent("contact-error");
      // Le bouton redevient « Envoyer » ; seul l'encadré d'erreur (avec le
      // lien mailto pré-rempli) informe le visiteur : un seul message.
      setStatus("idle");
      setSendFailed(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    if (!started) {
      setStarted(true);
      trackEvent("contact-start");
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass =
    "w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-ink placeholder:text-stone/70 transition-colors focus:border-ink focus:outline-none";

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-5xl leading-none font-extrabold tracking-[-0.04em] md:text-7xl">
            {t("contact.title")}
          </h2>
          <p className="text-xl text-stone">{t("contact.subtitle")}</p>
          <p className="text-stone-dark">
            <a
              href={`mailto:${CONTACT_CONFIG.CONTACT_EMAIL}`}
              data-umami-event="contact-mailto"
              className="font-semibold text-signal-text underline-offset-4 hover:underline"
            >
              {CONTACT_CONFIG.CONTACT_EMAIL}
            </a>
          </p>
        </div>

        {status === "success" ? (
          // Après l'envoi, le formulaire est remplacé par une confirmation
          // unique (plutôt qu'un message dans le bouton + un encadré).
          <div
            role="status"
            className="flex flex-col items-start justify-center gap-5 rounded-2xl border border-line bg-paper p-6 md:p-10"
          >
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-xl text-signal"
            >
              ✓
            </span>
            <p className="font-display text-2xl font-bold tracking-[-0.02em]">
              {t("contact.form.success")}
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="cursor-pointer font-semibold text-signal-text underline-offset-4 hover:underline"
            >
              {t("contact.form.sendAnother")}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-paper p-6 md:p-10"
          >
            <div className="mb-6">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                {t("contact.form.name")}{" "}
                <span aria-hidden="true" className="text-signal-text">
                  *
                </span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                {t("contact.form.email")}{" "}
                <span aria-hidden="true" className="text-signal-text">
                  *
                </span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                {t("contact.form.phone")}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="offerType"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                {t("contact.form.offerType")}
              </label>
              <select
                id="offerType"
                name="offerType"
                value={formData.offerType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">---</option>
                <option value={t("contact.form.offers.audit")}>
                  {t("contact.form.offers.audit")}
                </option>
                <option value={t("contact.form.offers.sprint")}>
                  {t("contact.form.offers.sprint")}
                </option>
                <option value={t("contact.form.offers.build")}>
                  {t("contact.form.offers.build")}
                </option>
                <option value={t("contact.form.offers.run")}>
                  {t("contact.form.offers.run")}
                </option>
                <option value={t("contact.form.offers.other")}>
                  {t("contact.form.offers.other")}
                </option>
              </select>
            </div>

            <div className="mb-8">
              <label
                htmlFor="project"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                {t("contact.form.project")}{" "}
                <span aria-hidden="true" className="text-signal-text">
                  *
                </span>
              </label>
              <textarea
                id="project"
                name="project"
                required
                rows={6}
                value={formData.project}
                onChange={handleChange}
                placeholder={t("contact.form.projectPlaceholder")}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 font-semibold text-paper transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status !== "sending" && (
                <>
                  {t("contact.form.submit")}
                  <span aria-hidden="true" className="text-signal">
                    →
                  </span>
                </>
              )}
              {status === "sending" && (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-paper border-t-transparent" />
                  {t("contact.form.sending")}
                </>
              )}
            </button>

            {sendFailed && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-700/30 bg-red-50 p-4 text-center text-sm text-red-800"
              >
                {t.rich("contact.form.errorFallback", {
                  email: CONTACT_CONFIG.CONTACT_EMAIL,
                  link: (chunks) => (
                    <a
                      href={fallbackMailto()}
                      data-umami-event="contact-mailto-fallback"
                      className="font-semibold text-ink underline"
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactForm;
