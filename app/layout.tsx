import "./globals.css";
import type { Metadata } from "next";
import React from "react";
import { cookies, headers } from "next/headers";
import { detectPreferredLocale } from "../lib/i18n/detect-locale";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com"),
  title: "FoodChow – Global Online Ordering & POS System for Restaurants",
  description:
    "FoodChow is a global, white-label online ordering and POS platform for restaurants. Launch branded apps and website with zero setup fees and pay-per-success pricing.",
  keywords: [
    "restaurant POS system",
    "online ordering platform",
    "restaurant management software",
    "white label restaurant tech",
    "food delivery system",
    "restaurant technology"
  ],
  authors: [{ name: "FoodChow" }],
  creator: "FoodChow",
  publisher: "FoodChow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  }
};

const LOCALE_COOKIE = "fc_locale";

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const hdrs = headers();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE)?.value ?? undefined;

  const locale = cookieLocale
    ? cookieLocale
    : detectPreferredLocale({
        headers: hdrs,
        geo: { country: hdrs.get("x-vercel-ip-country") }
      });

  return (
    <html lang={locale}>
      <body data-locale={locale}>{children}</body>
    </html>
  );
}



