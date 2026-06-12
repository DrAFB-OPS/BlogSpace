import { NextRequest, NextResponse } from "next/server";
import {
  getAllPosts,
  postExists,
  savePost,
  slugify,
  type PostFrequency,
} from "@/lib/posts";

export async function GET() {
  return NextResponse.json({ posts: getAllPosts() });
}

export async function POST(request: NextRequest) {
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

  const baseSlug = `${date}-${slugify(title)}`;
  let slug = baseSlug;
  let suffix = 2;
  while (postExists(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  savePost(slug, {
    title,
    date,
    frequency,
    excerpt: excerpt ?? "",
    tags: tags ?? [],
    content,
  });

  return NextResponse.json({ slug }, { status: 201 });
}
