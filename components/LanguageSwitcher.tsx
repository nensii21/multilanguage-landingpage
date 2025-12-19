"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { getPrimaryLocales } from "../lib/i18n/config";

const primaryLocales = getPrimaryLocales();

export function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const segments = pathname.split("/").filter(Boolean);
  const [, ...restSegments] = segments; // drop existing locale

  function switchTo(locale: string) {
    const newPath = `/${locale}${
      restSegments.length ? "/" + restSegments.join("/") : ""
    }`;

    // Persist the user's explicit language choice so we don't override it
    // with geo or browser-based detection on future visits.
    if (typeof document !== "undefined") {
      document.cookie = `fc_locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}`;
    }

    router.push(newPath as any);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v: boolean) => !v)}
        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
        <span>
          {
            primaryLocales.find((l) => l.code === currentLocale)?.label ??
            currentLocale.toUpperCase()
          }
        </span>
        <svg
          className="h-3 w-3 text-slate-500"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path
            d="M3 4.5 6 7.5 9 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-1 w-40 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
          <ul
            className="max-h-[60vh] overflow-y-auto py-1 text-xs"
            role="listbox"
          >
            {primaryLocales.map((locale) => (
              <li key={locale.code}>
                <button
                  type="button"
                  onClick={() => switchTo(locale.code)}
                  className={`flex w-full items-center justify-between px-3 py-1.5 text-left hover:bg-slate-50 ${
                    locale.code === currentLocale ? "font-semibold text-brand" : ""
                  }`}
                  role="option"
                  aria-selected={locale.code === currentLocale}
                >
                  <span>{locale.label}</span>
                  {locale.code === currentLocale && (
                    <span aria-hidden="true">✓</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-100 px-3 py-2 text-[11px] text-slate-500 bg-slate-50">
            We pick a language from your region and browser on first visit. You
            can change it here at any time and we&apos;ll remember your choice.
          </div>
        </div>
      )}
    </div>
  );
}


