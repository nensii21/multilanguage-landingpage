"use client";

import { useEffect } from "react";
import { normalizeLocale, fallbackLocale } from "../../../lib/i18n/config";

type Props = {
  params: { locale: string };
};

export default function PartnersPage({ params }: Props) {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;

  useEffect(() => {
    // Redirect to the main page with the partners anchor
    // Using window.location to preserve hash fragment
    if (typeof window !== "undefined") {
      window.location.href = `/${locale}#partners`;
    }
  }, [locale]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-slate-600">Redirecting to partners section...</p>
    </div>
  );
}

