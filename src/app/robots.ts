import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_BASE_URL || 'https://shop.meterbolic.com';

// Paths with no SEO value or that need a sign-in.
const PRIVATE = [
  '/api/',
  '/checkout/success', // session_id query param, no SEO value
  '/admin',            // admin shell — gated client-side, never indexable
  '/admin/',
  '/auth-callback',    // post-auth landing, no SEO value
  '/chat',             // chatbot UI — needs sign-in, not crawl-friendly
  '/profile',
  '/personalize',
  '/activity',
];

// AI search and assistant crawlers. Listed explicitly so the blog, the
// llms.txt map and the full-text export are clearly open to answer
// engines (ChatGPT, Claude, Perplexity, Google AI, Apple, Meta, Amazon).
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'meta-externalagent',
  'Amazonbot',
  'DuckAssistBot',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: ['/', '/blog', '/blog/', '/llms.txt', '/llms-full.txt'], disallow: PRIVATE },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
