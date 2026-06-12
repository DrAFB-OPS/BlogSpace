import { NextRequest, NextResponse } from "next/server";
import {
  deletePost,
  getPostForEdit,
  isValidSlug,
  postExists,
  renamePost,
  savePost,
  slugify,
  type PostFrequency,
} from "@/lib/posts";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const post = getPostForEdit(slug);
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!isValidSlug(slug) || !postExists(slug)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json();
  const { title, date, frequency, excerpt, tags, content } = body as {
    title?: string;
    date?: string;
    frequency?: PostFrequency;
    excerpt?: string;
    tags?: string[];
    content?: string;
  };

  if (!title || !date || !frequency || !content) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!["daily", "weekly", "monthly"].includes(frequency)) {
    return NextResponse.json({ error: "Invalid frequency" }, { status: 400 });
  }

  const desiredSlug = `${date}-${slugify(title)}`;
  let finalSlug = slug;

  if (desiredSlug !== slug) {
    let candidate = desiredSlug;
    let suffix = 2;
    while (postExists(candidate) && candidate !== slug) {
      candidate = `${desiredSlug}-${suffix}`;
      suffix += 1;
    }
    finalSlug = candidate;
  }

  savePost(slug, {
    title,
    date,
    frequency,
    excerpt: excerpt ?? "",
    tags: tags ?? [],
    content,
  });

  if (finalSlug !== slug) {
    renamePost(slug, finalSlug);
  }

  return NextResponse.json({ slug: finalSlug });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  if (!isValidSlug(slug) || !postExists(slug)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  deletePost(slug);
  return NextResponse.json({ ok: true });
}
