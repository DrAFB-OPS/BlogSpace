import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type PostFrequency = "daily" | "weekly" | "monthly";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  frequency: PostFrequency;
  excerpt: string;
  tags: string[];
  readingTime: string;
};

export type Post = PostMeta & {
  contentHtml: string;
};

function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"));
}

function parsePost(slug: string): { meta: PostMeta; content: string } {
  const fullPath = path.join(postsDirectory, slug);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const meta: PostMeta = {
    slug: slug.replace(/\.md$/, ""),
    title: data.title ?? "Untitled",
    date: data.date ?? "",
    frequency: (data.frequency as PostFrequency) ?? "monthly",
    excerpt: data.excerpt ?? "",
    tags: data.tags ?? [],
    readingTime: readingTime(content).text,
  };

  return { meta, content };
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => parsePost(slug).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostsByFrequency(frequency: PostFrequency): PostMeta[] {
  return getAllPosts().filter((post) => post.frequency === frequency);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filename = `${slug}.md`;
  const fullPath = path.join(postsDirectory, filename);
  if (!fs.existsSync(fullPath)) return null;

  const { meta, content } = parsePost(filename);

  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  return { ...meta, contentHtml };
}

export function getAllPostSlugs(): string[] {
  return getPostSlugs().map((slug) => slug.replace(/\.md$/, ""));
}

export type PostInput = {
  title: string;
  date: string;
  frequency: PostFrequency;
  excerpt: string;
  tags: string[];
  content: string;
};

export type PostForEdit = PostInput & { slug: string };

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function postExists(slug: string): boolean {
  return fs.existsSync(path.join(postsDirectory, `${slug}.md`));
}

export function getPostForEdit(slug: string): PostForEdit | null {
  if (!isValidSlug(slug)) return null;
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? "",
    date: data.date ?? "",
    frequency: (data.frequency as PostFrequency) ?? "monthly",
    excerpt: data.excerpt ?? "",
    tags: data.tags ?? [],
    content: content.trim(),
  };
}

export function savePost(slug: string, input: PostInput): void {
  if (!isValidSlug(slug)) {
    throw new Error("Invalid slug");
  }
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }

  const fileContents = matter.stringify(input.content.trim() + "\n", {
    title: input.title,
    date: input.date,
    frequency: input.frequency,
    excerpt: input.excerpt,
    tags: input.tags,
  });

  fs.writeFileSync(path.join(postsDirectory, `${slug}.md`), fileContents, "utf8");
}

export function deletePost(slug: string): void {
  if (!isValidSlug(slug)) {
    throw new Error("Invalid slug");
  }
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

export function renamePost(oldSlug: string, newSlug: string): void {
  if (!isValidSlug(oldSlug) || !isValidSlug(newSlug)) {
    throw new Error("Invalid slug");
  }
  if (oldSlug === newSlug) return;
  const oldPath = path.join(postsDirectory, `${oldSlug}.md`);
  const newPath = path.join(postsDirectory, `${newSlug}.md`);
  if (fs.existsSync(newPath)) {
    throw new Error("A post with this slug already exists");
  }
  fs.renameSync(oldPath, newPath);
}
