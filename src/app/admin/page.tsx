import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import LogoutButton from "./LogoutButton";
import DeletePostButton from "./DeletePostButton";

export default function AdminDashboardPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Manage Posts
        </h1>
        <LogoutButton />
      </div>

      <div className="mt-6">
        <Link
          href="/admin/posts/new"
          className="inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          + New Post
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-zinc-200 dark:divide-zinc-800">
        {posts.map((post) => (
          <li key={post.slug} className="flex items-center justify-between gap-4 py-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                <span>{post.frequency}</span>
                <span>&middot;</span>
                <time>{post.date}</time>
              </div>
              <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-50">{post.title}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3 text-sm font-medium">
              <Link href={`/blog/${post.slug}`} className="text-zinc-500 hover:underline dark:text-zinc-400">
                View
              </Link>
              <Link href={`/admin/posts/${post.slug}`} className="text-blue-600 hover:underline dark:text-blue-400">
                Edit
              </Link>
              <DeletePostButton slug={post.slug} />
            </div>
          </li>
        ))}
        {posts.length === 0 && (
          <li className="py-4 text-sm text-zinc-500 dark:text-zinc-400">No posts yet.</li>
        )}
      </ul>
    </div>
  );
}
