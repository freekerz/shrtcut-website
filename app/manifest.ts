import type { MetadataRoute } from "next";

// Manifeste web : icônes pour Android / « ajouter à l'écran d'accueil ».
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shrtcut",
    short_name: "Shrtcut",
    start_url: "/",
    display: "browser",
    background_color: "#F5F3EE",
    theme_color: "#141416",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
