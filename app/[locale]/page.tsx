import type { Metadata } from "next";
import { headers } from "next/headers";
import { FAQAccordion } from "../../components/FAQAccordion";
import { LanguageSwitcher } from "../../components/LanguageSwitcher";
import { SectionHeading } from "../../components/SectionHeading";
import {
  fallbackLocale,
  getPrimaryLocales,
  normalizeLocale
} from "../../lib/i18n/config";
import { getMessages } from "../../lib/i18n/translator";
import { getHeroImageUrl, getOrderingImageUrl } from "../../lib/images/hero-images";

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;
  const messages = await getMessages(locale);
  const primaryLocales = getPrimaryLocales();

  const alternates: Record<string, string> = {};
  primaryLocales.forEach((loc) => {
    alternates[loc.code] = `/${loc.code}/`;
  });
  alternates["x-default"] = "/en-us/";

  // Dynamic, locale-specific metadata
  const title = `${messages.common.brandName} – ${messages.sections.onlineOrderingTitle}`;
  const description = messages.sections.onlineOrderingSubtitle || 
    `${messages.common.brandName} is a white-label, global online ordering and POS platform for restaurants. Launch branded apps and website with zero setup fees.`;
  const heroImage = getHeroImageUrl({ locale, country: null });

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/`,
      languages: alternates
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale,
      alternateLocale: Object.keys(alternates).filter(k => k !== "x-default"),
      siteName: messages.common.brandName,
      images: [
        {
          url: heroImage,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [heroImage]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1
      }
    }
  };
}

export default async function LocaleLandingPage({ params }: Props) {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;
  const hdrs = headers();
  const countryHeader =
    hdrs.get("x-vercel-ip-country") ||
    hdrs.get("x-country-code") ||
    hdrs.get("cf-ipcountry");

  const messages = await getMessages(locale);
  const heroImage = getHeroImageUrl({ locale, country: countryHeader });
  const orderingImage = getOrderingImageUrl({ locale, country: countryHeader });

  const primaryLocales = getPrimaryLocales();

  // Generate structured data for FAQ schema (SEO)
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: messages.faqs.map((faq: { question: string; answer: string }) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      {/* Structured Data for SEO - FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <main className="min-h-screen bg-grayBg pb-16">
      {/* Skip to content link for accessibility */}
      <a
        href="#features"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* Top navigation */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="container-page flex items-center justify-between py-3">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white shadow-sm text-base">
              <span aria-hidden="true">🍽️</span>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              {messages.common.brandName}
            </span>
          </div>

          {/* Primary navigation */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900">
              {messages.nav.features}
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              {messages.nav.pricing}
            </a>
            <a href="#partners" className="hover:text-slate-900">
              {messages.nav.partners ?? "Partners"}
            </a>
            <a href="#contact" className="hover:text-slate-900">
              {messages.nav.contact ?? "Contact"}
            </a>
          </nav>

          {/* Auth actions + language */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
              {messages.nav.login ?? "Login"}
            </button>
            <button className="hidden sm:inline-flex items-center justify-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-brand-dark">
              {messages.nav.signup ?? messages.common.primaryCta}
            </button>
            <LanguageSwitcher currentLocale={locale} />
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="hero-gradient">
        <div className="container-page section-padding grid gap-10 lg:grid-cols-[1.1fr,1fr] items-center">
          <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-slate-900">
              {messages.hero.title}
            </h1>
            {(messages.hero as any).summary && (
              <p className="max-w-xl text-xs sm:text-sm text-slate-600">
                {(messages.hero as any).summary}
              </p>
            )}
            <p className="max-w-xl text-sm text-slate-600">
              {messages.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button className="btn-primary">
                {messages.common.primaryCta}
              </button>
              <button className="btn-secondary">
                {messages.common.secondaryCta}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              {((messages.hero as any).featureBullets ??
                [messages.hero.restaurantCount, messages.hero.noSetupFees]
              ).map((bullet: string) => (
                <div key={bullet} className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-[10px] text-brand">
                    ✓
                  </span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand-light/60 via-white to-sky-100 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-card">
              <img
                src={heroImage}
                alt="Restaurant owner using FoodChow ordering dashboard on a tablet"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/90 p-3 shadow-md">
                <p className="text-[11px] font-medium text-slate-900">
                  Live orders across delivery, pickup, and table service.
                </p>
                <p className="text-[11px] text-slate-500">
                  Track every ticket in real time from any device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose section */}
      <section id="features" className="section-padding">
        <div className="container-page space-y-10">
          <SectionHeading
            title={messages.sections.whyChooseTitle}
            subtitle={messages.sections.whyChooseSubtitle}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {messages.whyCards?.map(
              (
                card: { title: string; body: string },
                index: number
              ) => {
                const icons = ["🏷️", "💳", "⚡"];
                const icon = icons[index] ?? "⭐";
                return (
                  <article key={card.title} className="card space-y-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-base">
                      <span aria-hidden="true">{icon}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600">{card.body}</p>
                  </article>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* Dedicated online ordering section */}
      <section className="section-padding bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr,0.7fr] items-center">
          <div className="space-y-6">
            <SectionHeading
              title={messages.sections.onlineOrderingTitle}
              subtitle={messages.sections.onlineOrderingSubtitle}
              align="left"
            />
            <ul className="space-y-2 text-xs text-slate-600">
              {messages.features.owners.map((item: string) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 text-emerald-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn-primary">
              {(messages.sections as any).onlineOrderingCta ??
                "Create Your Online Ordering System Now"}
            </button>
          </div>

          <div className="flex justify-center">
            <div className="relative max-w-xs w-full overflow-hidden rounded-3xl bg-white shadow-card">
              <img
                src={orderingImage}
                alt="Customer using FoodChow USA online ordering on a phone"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Powerful POS System for USA Restaurants */}
      <section className="section-padding bg-grayBg">
        <div className="container-page space-y-8">
          <SectionHeading
            title={messages.sections.posTitle}
            subtitle={
              (messages.sections as any).posGridSubtitle ??
              messages.sections.posSubtitle
            }
          />

          <div className="grid gap-6 md:grid-cols-4">
            {(((messages as any).posColumns ?? []) as {
              title: string;
              body: string;
            }[]).map((col, index) => {
              const icons = ["💳", "📊", "🍽️", "📋"];
              const icon = icons[index] ?? "⭐";
              return (
                <article
                  key={col.title}
                  className="card flex flex-col items-center text-center space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand text-lg">
                    <span aria-hidden="true">{icon}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {col.title}
                  </h3>
                  <p className="text-xs text-slate-600">{col.body}</p>
                </article>
              );
            })}
          </div>

          {(messages as any).posFooter && (
            <p className="text-[11px] text-center text-slate-500">
              {(messages as any).posFooter}
            </p>
          )}
        </div>
      </section>

      {/* Contactless QR code / digital menu section */}
      <section id="partners" className="section-padding bg-white">
        <div className="container-page space-y-10">
          <SectionHeading
            title={
              (messages.sections as any).qrTitle ??
              "Contactless QR Code Menu / Digital Menu for USA Restaurants"
            }
            subtitle={(messages.sections as any).qrSubtitle}
          />

          <div className="grid gap-6 md:grid-cols-3">
            {(((messages as any).qrSteps ?? []) as {
              title: string;
              body: string;
            }[]).map((step, index) => {
              const icons = ["📷", "👀", "✅"];
              const icon = icons[index] ?? "•";
              return (
                <article
                  key={step.title}
                  className="card text-center space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light text-brand text-lg mx-auto">
                    <span aria-hidden="true">{icon}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600">{step.body}</p>
                </article>
              );
            })}
          </div>

          <ul className="space-y-2 text-xs text-slate-600">
            {(((messages as any).qrBullets ?? []) as string[]).map((bullet) => (
              <li key={bullet} className="flex items-center gap-2">
                <span className="mt-0.5 text-emerald-500">✓</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partner / reseller CTA (also used as "Pricing" anchor) */}
      <section id="pricing" className="section-padding bg-emerald-50">
        <div className="container-page">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-8 shadow-card sm:px-10 sm:py-10">
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                {(messages.common as any).partnerTitle ??
                  "Start a Restaurant Tech Business in the USA"}
              </h2>
              <p className="text-xs text-slate-600 sm:text-sm">
                {(messages.common as any).partnerSubtitle}
              </p>
            </div>

            <div className="mt-5 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
              {(((messages.common as any).partnerBullets ??
                []) as string[]).map((bullet) => (
                <div key={bullet} className="flex items-start gap-2">
                  <span className="mt-0.5 text-emerald-500">✓</span>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-center sm:justify-start">
              <button className="btn-accent">
                {(messages.common as any).partnerCta ??
                  "Become a Partner in USA"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cities we serve in USA */}
      <section id="how-it-works" className="section-padding bg-grayBg">
        <div className="container-page space-y-8">
          <SectionHeading
            title={
              (messages.sections as any).citiesTitle ??
              "Cities We Serve in the USA"
            }
            subtitle={(messages.sections as any).citiesSubtitle}
          />

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {(((messages as any).cities ?? []) as {
              name: string;
              blurb: string;
              tags?: string[];
            }[]).map((city) => (
              <article
                key={city.name}
                className="card space-y-2 text-xs"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {city.name}
                </h3>
                <p className="text-slate-600">{city.blurb}</p>
                {city.tags && city.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {city.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex rounded-full bg-brand-light px-2 py-0.5 text-[10px] font-medium text-brand"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section-padding bg-white">
        <div className="container-page space-y-8">
          <SectionHeading
            title={messages.sections.faqTitle}
            subtitle={messages.sections.faqSubtitle}
          />
          <FAQAccordion items={messages.faqs} />
        </div>
      </section>

      {/* Final CTA / growth platform */}
      <section id="contact" className="section-padding bg-emerald-50">
        <div className="container-page text-center space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
            {messages.common.finalCta}
          </h2>
          <p className="mx-auto max-w-xl rounded-lg border border-emerald-100 bg-white/60 px-4 py-2 text-xs text-slate-600">
            {messages.common.finalCtaSubtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button className="btn-primary">
              {messages.common.primaryCta}
            </button>
            <button className="btn-secondary">
              {messages.common.secondaryCta}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-[11px] text-slate-500">
        <div className="container-page flex flex-col items-center justify-between gap-3 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {messages.common.brandName}. All
            rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>
    </main>
    </>
  );
}


