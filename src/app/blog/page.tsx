import Link from "next/link";
import { getAllPosts, type PostFrequency } from "@/lib/posts";

export const metadata = {
  title: "Blog",
  description: "Daily notes, weekly deep dives, and monthly essays.",
};

const FREQUENCY_LABELS: Record<PostFrequency, string> = {
  daily: "Daily Notes",
  weekly: "Weekly Deep Dives",
  monthly: "Monthly Essays",
};

const FREQUENCY_ORDER: PostFrequency[] = ["monthly", "weekly", "daily"];

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allPosts = getAllPosts();

  const posts =
    category && (category === "daily" || category === "weekly" || category === "monthly")
      ? allPosts.filter((post) => post.frequency === category)
      : allPosts;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Blog
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Daily notes, weekly deep dives, and monthly essays on research, policy, and data.
      </p>

      {/* Category filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/blog"
          className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors ${
            !category
              ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
              : "border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600"
          }`}
        >
          All
        </Link>
        {FREQUENCY_ORDER.map((freq) => (
          <Link
            key={freq}
            href={`/blog?category=${freq}`}
            className={`rounded-full border px-3 py-1 text-sm font-medium capitalize transition-colors ${
              category === freq
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                : "border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600"
            }`}
          >
            {freq}
          </Link>
        ))}
      </div>

      {/* Post list */}
      <ul className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800">
        {posts.map((post) => (
          <li key={post.slug} className="py-5">
            <Link href={`/blog/${post.slug}`} className="group block">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                <span>{FREQUENCY_LABELS[post.frequency]}</span>
                <span>&middot;</span>
                <time>{post.date}</time>
                <span>&middot;</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-1 font-serif text-lg font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                {post.title}
              </h2>
              {post.excerpt && (
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
              )}
            </Link>
          </li>
        ))}
        {posts.length === 0 && (
          <li className="py-5 text-sm text-zinc-500 dark:text-zinc-400">
            No posts in this category yet.
          </li>
        )}
      </ul>
    </div>
  );
}
