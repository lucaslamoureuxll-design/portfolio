import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Portfolio - Lucas Lamoureux",
    short_name: "Lucas Lamoureux",
    description: "Portfolio de Lucas Lamoureux, étudiant en BUT MMI.",
    start_url: "/",
    display: "standalone",
    background_color: "#121412",
    theme_color: "#121412",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
