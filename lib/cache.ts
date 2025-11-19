import type { CacheEntry } from "@/types/etf";
import { CACHE_DURATION } from "@/types/etf";

// Simple in-memory cache
const cache = new Map<string, CacheEntry<any>>();

export function getFromCache<T>(key: string): T | null {
  const entry = cache.get(key);

  if (!entry) {
    return null;
  }

  // Check if cache entry is still valid
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  return entry.data as T;
}

export function setInCache<T>(
  key: string,
  data: T,
  duration: number = CACHE_DURATION
): void {
  const entry: CacheEntry<T> = {
    data,
    timestamp: Date.now(),
    expiresAt: Date.now() + duration,
  };

  cache.set(key, entry);
}

export function clearCache(): void {
  cache.clear();
}

export function deleteCacheKey(key: string): boolean {
  return cache.delete(key);
}

// Clean up expired entries periodically (every 5 minutes)
if (typeof window === "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of cache.entries()) {
      if (now > entry.expiresAt) {
        cache.delete(key);
      }
    }
  }, 5 * 60 * 1000);
}
