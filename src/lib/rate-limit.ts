import "server-only";

/**
 * Contact endpoint rate limiting.
 * Uses Upstash Redis REST when configured (works on serverless);
 * falls back to an in-memory sliding window otherwise.
 */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

const memoryHits = new Map<string, number[]>();

async function upstashLimit(key: string): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return true;

  try {
    const headers = { Authorization: `Bearer ${token}` };
    const countRes = await fetch(`${url}/incr/ratelimit:${key}`, {
      headers,
      cache: "no-store",
    });
    const data = (await countRes.json()) as { result?: number };
    const count = data.result ?? MAX_PER_WINDOW + 1;
    if (count === 1) {
      await fetch(`${url}/expire/ratelimit:${key}/60`, {
        headers,
        cache: "no-store",
      });
    }
    return count <= MAX_PER_WINDOW;
  } catch {
    return memoryLimit(key);
  }
}

function memoryLimit(key: string): boolean {
  const now = Date.now();
  const recent = (memoryHits.get(key) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  if (recent.length >= MAX_PER_WINDOW) {
    memoryHits.set(key, recent);
    return false;
  }
  recent.push(now);
  memoryHits.set(key, recent);
  return true;
}

export async function rateLimit(key: string): Promise<boolean> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (upstashUrl && upstashToken) {
    return upstashLimit(key);
  }
  return memoryLimit(key);
}