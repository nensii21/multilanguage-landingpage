import Link from "next/link";
import { normalizeLocale, fallbackLocale } from "../../lib/i18n/config";

type Props = {
  params: { locale: string };
};

export default function NotFound({ params }: Props) {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;

  return (
    <div className="min-h-screen bg-grayBg flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-6xl font-bold text-brand">404</h1>
        <h2 className="text-2xl font-semibold text-slate-900">
          Page Not Found
        </h2>
        <p className="text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={`/${locale}`}
            className="btn-primary"
          >
            Go to Homepage
          </Link>
          <Link
            href={`/${locale}#features`}
            className="btn-secondary"
          >
            View Features
          </Link>
        </div>
      </div>
    </div>
  );
}

