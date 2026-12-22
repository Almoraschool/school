import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.beershebaalmora.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/academics", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/facility", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/toppers", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/registration", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/image-gallery", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/news-event", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/message", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/disclosure", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/contact-us", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
