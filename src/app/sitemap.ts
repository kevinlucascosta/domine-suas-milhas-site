import type { MetadataRoute } from "next";

const siteUrl = "https://lary-milhas.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/como-funciona",
    "/cadastro",
    "/privacidade",
    "/cookies",
    "/termos",
    "/reembolso",
    "/direitos",
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
