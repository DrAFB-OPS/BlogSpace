import { notFound } from "next/navigation";
import { getPostForEdit } from "@/lib/posts";
import PostForm from "../../PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostForEdit(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Edit Post
      </h1>
      <PostForm
        slug={slug}
        initialValues={{
          title: post.title,
          date: post.date,
          frequency: post.frequency,
          excerpt: post.excerpt,
          tags: post.tags.join(", "),
          content: post.content,
        }}
      />
    </div>
  );
}
