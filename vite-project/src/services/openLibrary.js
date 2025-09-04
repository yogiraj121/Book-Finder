// Simple Open Library search client with in-memory cache

const cache = new Map();

function buildSearchUrl({ title, author, page = 1 }) {
  const params = new URLSearchParams();
  if (title && title.trim().length > 0) params.set("title", title.trim());
  if (author && author.trim().length > 0) params.set("author", author.trim());
  params.set("page", String(page));
  // Using json endpoint
  return `https://openlibrary.org/search.json?${params.toString()}`;
}

export function getCoverUrl(coverId, size = "M") {
  if (!coverId) return null;
  // Sizes: S, M, L
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export async function searchBooks({ title, author, page = 1 }) {
  const url = buildSearchUrl({ title, author, page });
  if (cache.has(url)) {
    return cache.get(url);
  }
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Search failed (${res.status})`);
  }
  const data = await res.json();
  const normalized = {
    total: data?.numFound ?? 0,
    page,
    docs: Array.isArray(data?.docs) ? data.docs : [],
  };
  cache.set(url, normalized);
  return normalized;
}

export function clearSearchCache() {
  cache.clear();
}
