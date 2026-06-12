# Personal Website

A personal academic/consultant site built with Next.js (App Router), TypeScript, and Tailwind CSS. Includes a profile homepage and a markdown-powered blog supporting daily, weekly, and monthly posts.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Customizing your profile

Edit [`src/lib/config.ts`](src/lib/config.ts) to update your name, bio, expertise areas, social links, and contact info. Replace [`public/profile.svg`](public/profile.svg) with your own photo (e.g. `profile.jpg`) and update `avatar` in `config.ts` accordingly. If you use a `.jpg`/`.png` photo, you can remove the `unoptimized` prop from the `<Image>` in `src/app/page.tsx`.

## Adding blog posts

Add a new markdown file to `content/posts/`. The filename becomes part of the URL slug (e.g. `2026-06-09-my-post.md` → `/blog/2026-06-09-my-post`).

Each post needs frontmatter:

```markdown
---
title: "My Post Title"
date: "2026-06-09"
frequency: "daily"   # one of: daily, weekly, monthly
excerpt: "A short one-line summary shown in listings."
tags: ["tag-one", "tag-two"]
---

Your markdown content goes here.
```

Posts are sorted by `date` (newest first) and can be filtered by `frequency` on the `/blog` page. No build configuration is needed — just add the file and it will appear automatically.

## Project structure

- `src/app/page.tsx` — homepage (profile, bio, expertise, recent posts)
- `src/app/blog/page.tsx` — blog listing with category filters
- `src/app/blog/[slug]/page.tsx` — individual post page
- `src/lib/posts.ts` — markdown parsing utilities
- `src/lib/config.ts` — site/profile configuration
- `content/posts/` — your markdown blog posts

## Deploy

The easiest way to deploy is [Vercel](https://vercel.com/new), the creators of Next.js.
