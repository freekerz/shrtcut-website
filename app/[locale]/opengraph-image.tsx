import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

// Image de partage (réseaux sociaux) générée dynamiquement, par locale.
// S'applique à toutes les pages sous /[locale] (home, mentions-légales…).
export const alt = "Shrtcut";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  // meta.title = "Shrtcut - Applications métier conçues, maintenues et sécurisées"
  // On garde la partie après le tiret comme accroche.
  const title = t("title");
  const tagline = title.includes(" - ") ? title.split(" - ").slice(1).join(" - ") : title;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#F5F3EE",
          color: "#141416",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 96, fontWeight: 800, letterSpacing: "-0.03em" }}>
          shrtcut
          <span style={{ color: "#FF5A1F" }}>_</span>
        </div>

        <div style={{ marginTop: 32, fontSize: 44, lineHeight: 1.25, fontWeight: 700, maxWidth: 960, color: "#141416" }}>
          {tagline}
        </div>

        <div style={{ marginTop: 56, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 44, height: 6, background: "#FF5A1F", borderRadius: 4 }} />
          <div style={{ fontSize: 28, color: "#57534E" }}>shrtcut.ai</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
