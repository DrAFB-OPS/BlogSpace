import { siteConfig } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-8 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href={`mailto:${siteConfig.email}`} className="hover:text-zinc-900 dark:hover:text-zinc-50">
            Email
          </a>
          <a href={siteConfig.social.linkedin} className="hover:text-zinc-900 dark:hover:text-zinc-50">
            LinkedIn
          </a>
          <a href={siteConfig.social.googleScholar} className="hover:text-zinc-900 dark:hover:text-zinc-50">
            Scholar
          </a>
          <a href={siteConfig.social.github} className="hover:text-zinc-900 dark:hover:text-zinc-50">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
