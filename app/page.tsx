import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { detectPreferredLocale } from "../lib/i18n/detect-locale";

export default function RootRedirectPage() {
  const hdrs = headers();
  const locale = detectPreferredLocale({
    headers: hdrs,
    geo: {
      country: hdrs.get("x-vercel-ip-country")
    }
  });

  redirect(`/${locale}`);
}


