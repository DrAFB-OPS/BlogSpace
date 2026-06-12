import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {/* Profile section */}
      <section className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:gap-8 sm:text-left">
        <Image
          src={siteConfig.avatar}
          alt={siteConfig.name}
          width={144}
          height={144}
          className="h-36 w-36 shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
          priority
        />
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {siteConfig.name}
          </h1>
          <p className="mt-1 text-base text-zinc-500 dark:text-zinc-400">
            {siteConfig.tagline}
          </p>
          <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
            {siteConfig.location}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm font-medium sm:justify-start">
            <a href={`mailto:${siteConfig.email}`} className="text-blue-600 hover:underline dark:text-blue-400">
              Email
            </a>
            <a href={siteConfig.social.linkedin} className="text-blue-600 hover:underline dark:text-blue-400">
              LinkedIn
            </a>
            <a href={siteConfig.social.googleScholar} className="text-blue-600 hover:underline dark:text-blue-400">
              Google Scholar
            </a>
            <a href={siteConfig.social.github} className="text-blue-600 hover:underline dark:text-blue-400">
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="mt-12 space-y-4">
        {siteConfig.bio.map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            {paragraph}
          </p>
        ))}
      </section>

      {/* Expertise */}
      <section className="mt-12">
        <h2 className="font-serif text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Areas of Expertise
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {siteConfig.expertise.map((area) => (
            <div
              key={area.title}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{area.title}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent posts */}
      {recentPosts.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Recent Writing
            </h2>
            <Link href="/blog" className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
              View all posts →
            </Link>
          </div>
          <ul className="mt-5 space-y-5">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                    <span>{post.frequency}</span>
                    <span>&middot;</span>
                    <time>{post.date}</time>
                  </div>
                  <h3 className="mt-1 font-medium text-zinc-900 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
