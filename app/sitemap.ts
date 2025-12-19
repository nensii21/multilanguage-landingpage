import { MetadataRoute } from "next";
import { getPrimaryLocales } from "../lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const primaryLocales = getPrimaryLocales();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com";

  const entries: MetadataRoute.Sitemap = primaryLocales.map((locale) => ({
    url: `${baseUrl}/${locale.code}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: locale.code === "en-us" ? 1.0 : 0.8,
    alternates: {
      languages: Object.fromEntries(
        primaryLocales.map((loc) => [loc.code, `${baseUrl}/${loc.code}`])
      )
    }
  }));

  return entries;
}

