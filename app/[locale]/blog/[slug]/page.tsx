import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { normalizeLocale, fallbackLocale } from "../../../../lib/i18n/config";
import { translateObject } from "../../../../lib/i18n/translator";
import { getPostBySlug } from "../../../../lib/content/example-blog";

type Props = {
  params: { locale: string; slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const translated = await translateObject(
    { title: post.title, body: post.body },
    locale
  );

  return {
    title: translated.title,
    description: translated.body.slice(0, 150)
  };
}

export default async function BlogPostPage({ params }: Props) {
  const locale = normalizeLocale(params.locale) ?? fallbackLocale;
  const rawPost = getPostBySlug(params.slug);

  if (!rawPost) {
    notFound();
  }

  const post = rawPost!;

  const translated = await translateObject(
    { title: post.title, body: post.body },
    locale
  );

  return (
    <main className="min-h-screen bg-grayBg py-10">
      <div className="container-page max-w-3xl space-y-4">
        <p className="text-xs text-slate-500">
          Blog · {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">
          {translated.title}
        </h1>
        <p className="text-sm text-slate-700 leading-relaxed">
          {translated.body}
        </p>
      </div>
    </main>
  );
}


