// Types shared between the server content layer (lib/blog.ts) and client
// components, which must not import node:fs.
export type Faq = { q: string; a: string };
export type TocEntry = { id: string; text: string };
