import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";

const FREQUENCY_LABELS: Record<string, string> = {
  daily: "Daily Note",
  weekly: "Weekly Deep Dive",
  monthly: "Monthly Essay",
};

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/blog" className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
        ← Back to blog
      </Link>

      <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
        <span>{FREQUENCY_LABELS[post.frequency] ?? post.frequency}</span>
        <span>&middot;</span>
        <time>{post.date}</time>
        <span>&middot;</span>
        <span>{post.readingTime}</span>
      </div>

      <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {post.title}
      </h1>

      {post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div
        className="prose-post mt-8 text-zinc-800 dark:text-zinc-200"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
