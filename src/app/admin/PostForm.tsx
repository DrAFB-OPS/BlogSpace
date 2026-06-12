"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PostFrequency } from "@/lib/posts";

export type PostFormValues = {
  title: string;
  date: string;
  frequency: PostFrequency;
  excerpt: string;
  tags: string;
  content: string;
};

const DEFAULT_VALUES: PostFormValues = {
  title: "",
  date: new Date().toISOString().slice(0, 10),
  frequency: "daily",
  excerpt: "",
  tags: "",
  content: "",
};

export default function PostForm({
  initialValues,
  slug,
}: {
  initialValues?: PostFormValues;
  slug?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<PostFormValues>(initialValues ?? DEFAULT_VALUES);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(slug);

  function update<K extends keyof PostFormValues>(key: K, value: PostFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      title: values.title,
      date: values.date,
      frequency: values.frequency,
      excerpt: values.excerpt,
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      content: values.content,
    };

    const url = isEditing ? `/api/admin/posts/${slug}` : "/api/admin/posts";
    const method = isEditing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Something went wrong.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          required
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label htmlFor="date" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={values.date}
            onChange={(e) => update("date", e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            required
          />
        </div>
        <div className="flex-1">
          <label htmlFor="frequency" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Frequency
          </label>
          <select
            id="frequency"
            value={values.frequency}
            onChange={(e) => update("frequency", e.target.value as PostFrequency)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="excerpt" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Excerpt
        </label>
        <input
          id="excerpt"
          type="text"
          value={values.excerpt}
          onChange={(e) => update("excerpt", e.target.value)}
          placeholder="A short one-line summary shown in listings."
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Tags <span className="font-normal text-zinc-400">(comma-separated)</span>
        </label>
        <input
          id="tags"
          type="text"
          value={values.tags}
          onChange={(e) => update("tags", e.target.value)}
          placeholder="data, ai, policy"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Content <span className="font-normal text-zinc-400">(Markdown)</span>
        </label>
        <textarea
          id="content"
          value={values.content}
          onChange={(e) => update("content", e.target.value)}
          rows={18}
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 font-mono text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          required
        />
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {saving ? "Saving..." : isEditing ? "Save Changes" : "Create Post"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
