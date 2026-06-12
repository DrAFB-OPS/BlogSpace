import PostForm from "../../PostForm";

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        New Post
      </h1>
      <PostForm />
    </div>
  );
}
