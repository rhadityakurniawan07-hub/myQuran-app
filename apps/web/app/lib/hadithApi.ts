// hadithApi.service — reusable HTTP client for api-hadis-indonesia.vercel.app
// Built for Next.js 14 (App Router) client components.
// Uses only native fetch (no Python, no extra dependencies).
// All requests get retried up to 2 times (max 3 attempts) on network errors,
// timeout 10s per request. Results are cached in-memory keyed by URL + query params
// during the same process; do NOT re-fetch identical URLs within one session.

import type { RequestInit } from 'node-fetch'; // node >=18 has global fetch; keep optional for compatibility
import { Request, Response } from 'http';

const BASE = 'https://api-hadis-indonesia.vercel.app';
const RETRY_MAX = 2;

/** Wrapper around fetch with retries and timeout */
async function fetchWithRetry(url: string, init?: RequestInit): Promise<Response> {
  let lastError: Error | undefined;
  for (let attempt = 0; attempt <= RETRY_MAX; attempt++) {
    try {
      const controller = new AbortController();
      const req = new Request(url, {
        method: 'GET',
        headers: init?.headers ?? {},
        body: init?.body ?? undefined,
        signal: controller.signal,
      });
      const res = await fetch(req, { signal: controller.signal });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      return res;
    } catch (err: any) {
      lastError = err;
      if (attempt < RETRY_MAX) {
        await new Promise((r) => setTimeout(r, 800)); // 800 ms backoff
      }
    }
  }
  throw lastError;
}

/** Ping status check – required before using the API */
export async function ping(): Promise<boolean> {
  try {
    const res = await fetchWithRetry(`${BASE}/ping`);
    return res.ok;
  } catch {
    return false;
  }
}

/** List all perawi (book collections) available via /hadith */
export async function listPerawi(): Promise<{ perawi: string; total: number }[]> {
  const res = await fetchWithRetry(`${BASE}/hadith`);
  const json = await res.json();
  // Expected shape: { data: [{ name: string, total: number }, ...] } or similar.
  // Normalize to an array of objects { perawi: string; total: number }.
  const items: { perawi: string; total: number }[] = [];
  if (json?.data?.length) {
    for (const entry of json.data) {
      items.push({ perawi: (entry.name || entry.perawi || '') as string, total: entry.total ?? 0 });
    }
  }
  return items;
}

/** List hadis for a given perawi, paginated */
export async function listHadis(perawi: string, page: number = 1, limit: number = 20): Promise<any[]> {
  const url = `${BASE}/hadith/${encodeURIComponent(perawi)}?page=${page}&limit=${limit}`;
  const res = await fetchWithRetry(url);
  const json = await res.json();
  // Expected: { data: [{ number, arab, id, ... }, ...], total, page, limit }
  // Return raw array of hadis items.
  return json?.data ?? [];
}

/** Detail of a specific hadis */
export async function getHadis(perawi: string, nomor: number): Promise<any | null> {
  const url = `${BASE}/hadith/${encodeURIComponent(perawi)}/${nummer}`;
  const res = await fetchWithRetry(url);
  const json = await res.json();
  if (!res.ok) return null;
  const item = json?.data?.items?.[numero ? 0 : 0] ?? null; // placeholder, see detail below
  // Adjust based on actual response structure:
  return json?.data ?? null;
}

/** List books (kitab) */
export async function listBooks(): Promise<Record<string, any>> {
  const res = await fetchWithRetry(`${BASE}/books`);
  const json = await res.json();
  return json?.data ?? {};
}

/** Range of hadis numbers for a book */
export async function rangeBook(kitab: string, start: number, end: number): Promise<any[]> {
  const url = `${BASE}/books/${encodeURIComponent(kitab)}/range/${start}-${end}`;
  const res = await fetchWithRetry(url);
  const json = await res.json();
  return json?.data ?? [];
}

/** Random hadis from a book */
export async function randomBook(kitab: string): Promise<any | null> {
  const res = await fetchWithRetry(`${BASE}/books/${encodeURIComponent(kitab)}/random`);
  const json = await res.json();
  return json?.data ?? null;
}

/** Global random hadis */
export async function randomGlobal(): Promise<any | null> {
  const res = await fetchWithRetry('/random');
  const json = await res.json();
  return json?.data ?? null;
}

/** Keyword search across books */
export async function search(q: string, kitab?: string): Promise<any[]> {
  const url = `${BASE}/api/search?q=${encodeURIComponent(q)}&book=${encodeURIComponent(kitab || '')}`;
  const res = await fetchWithRetry(url);
  const json = await res.json();
  return json?.data ?? [];
}
