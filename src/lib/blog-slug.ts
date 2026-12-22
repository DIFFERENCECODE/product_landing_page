// Shared by lib/blog.ts (server, builds the table of contents) and
// components/BlogBody.tsx (client, sets heading ids). Kept in its own
// file so the client bundle never imports node:fs via lib/blog.ts.
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}
