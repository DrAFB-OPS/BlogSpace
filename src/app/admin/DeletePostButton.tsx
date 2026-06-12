"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeletePostButton({ slug }: { slug: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this post? This cannot be undone.")) return;

    setDeleting(true);
    const res = await fetch(`/api/admin/posts/${slug}`, { method: "DELETE" });
    setDeleting(false);

    if (res.ok) {
      router.refresh();
    } else {
      alert("Failed to delete post.");
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="text-red-600 hover:underline disabled:opacity-50 dark:text-red-400"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
