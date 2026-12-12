import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Milhas Rotadas — Domine suas Milhas",
    short_name: "Milhas Rotadas",
    description: "Aprenda a acumular, multiplicar e utilizar suas milhas.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F4F7FA",
    theme_color: "#142033",
    lang: "pt-BR",
    icons: [
      {
        src: "/milhas-rotadas-logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/milhas-rotadas-logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
