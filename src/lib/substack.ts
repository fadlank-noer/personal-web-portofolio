/**
 * Substack RSS feed → sidebar recents bridge (build time only).
 *
 * Posts are read from the publication's public feed (`{handle}/feed`) by
 * `FeedSubstackInitiator` while Astro renders — no prebuild step, nothing
 * written to disk. One request per build: the first caller starts the fetch
 * and every other caller (Sidebar + CmdKDialog on each page, plus 404) awaits
 * the same promise. Recents have no other source: when the feed cannot be
 * read, the sidebar shows an empty Recents section and the build log warns.
 */
import { FeedSubstackInitiator } from 'astro-substack';
import type { RecentItem } from './types/sidebar';

// Overrides arrive via import.meta.env (Astro loads .env files and process.env).
const DEFAULT_PUBLICATION_URL = 'https://fadlansthought.substack.com/';
const DEFAULT_LIMIT = 10;
// Dev server only — a build never expires the cache.
const DEV_CACHE_MS = 5 * 60_000;
// Shorter than the library defaults: 5 attempts cost ≈ 5 × timeout + 20 s of backoff.
const TIMEOUT_MS = 10_000;
const RETRY_DELAY_MS = 2_000;

const envUrl = import.meta.env.SUBSTACK_PUBLICATION_URL;
const publicationUrl = typeof envUrl === 'string' && envUrl ? envUrl : DEFAULT_PUBLICATION_URL;

const envLimit = Number(import.meta.env.SUBSTACK_LIMIT);
const limit = Number.isInteger(envLimit) && envLimit >= 1 ? envLimit : DEFAULT_LIMIT;

const envProxy = import.meta.env.SUBSTACK_PROXY_URL;
const proxyBaseUrl = typeof envProxy === 'string' && envProxy ? envProxy : undefined;

let cache: { at: number; items: RecentItem[] } | undefined;
let inflight: Promise<RecentItem[]> | undefined;

async function fetchRecents(): Promise<RecentItem[]> {
  const posts = await new FeedSubstackInitiator(publicationUrl).fetchPublications({
    limit,
    proxyBaseUrl,
    timeoutMs: TIMEOUT_MS,
    retryDelayMs: RETRY_DELAY_MS,
  });
  return posts.map((post) => ({
    // The feed carries no post id (always 0) — the slug is the stable key.
    id: `substack-${post.slug}`,
    title: post.title,
    time: post.postDate.slice(0, 10),
    tag: 'Substack',
    url: post.canonicalUrl,
    source: 'substack',
  }));
}

function isExpired(entry: { at: number }): boolean {
  return import.meta.env.DEV && Date.now() - entry.at > DEV_CACHE_MS;
}

export function getSubstackRecents(): Promise<RecentItem[]> {
  if (cache && !isExpired(cache)) return Promise.resolve(cache.items);
  inflight ??= fetchRecents()
    .catch((error: unknown) => {
      console.warn(
        `[substack] RSS feed unavailable — Recents rendered empty: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      return [];
    })
    .then((items) => {
      cache = { at: Date.now(), items };
      inflight = undefined;
      return items;
    });
  return inflight;
}
