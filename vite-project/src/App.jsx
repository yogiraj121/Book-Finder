import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { searchBooks } from "./services/openLibrary";
import ResultsList from "./components/ResultsList";
import DetailsModal from "./components/DetailsModal";

function useDebouncedValue(value, delayMs) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [author, setAuthor] = useState("");
  const [yearStart, setYearStart] = useState("");
  const [yearEnd, setYearEnd] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState({ total: 0, docs: [] });
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem("favorites");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [showFavorites, setShowFavorites] = useState(false);

  const debouncedQuery = useDebouncedValue(query, 400);
  const debouncedAuthor = useDebouncedValue(author, 400);
  const totalPages = useMemo(() => {
    return results.total ? Math.min(100, Math.ceil(results.total / 100)) : 0;
  }, [results.total]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults({ total: 0, docs: [] });
      setError("");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    searchBooks({ title: debouncedQuery, author: debouncedAuthor, page })
      .then(setResults)
      .catch((e) => setError(e.message || "Something went wrong"))
      .finally(() => setLoading(false));
  }, [debouncedQuery, debouncedAuthor, page]);

  const filteredAndSortedDocs = useMemo(() => {
    let docs = results.docs || [];
    // Year filter
    const ys = parseInt(yearStart, 10);
    const ye = parseInt(yearEnd, 10);
    if (!Number.isNaN(ys)) {
      docs = docs.filter((d) => (d.first_publish_year ?? -Infinity) >= ys);
    }
    if (!Number.isNaN(ye)) {
      docs = docs.filter((d) => (d.first_publish_year ?? Infinity) <= ye);
    }
    // Sorting
    const copy = [...docs];
    if (sortBy === "title") {
      copy.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    } else if (sortBy === "year_desc") {
      copy.sort(
        (a, b) =>
          (b.first_publish_year ?? -Infinity) -
          (a.first_publish_year ?? -Infinity)
      );
    } else if (sortBy === "year_asc") {
      copy.sort(
        (a, b) =>
          (a.first_publish_year ?? Infinity) -
          (b.first_publish_year ?? Infinity)
      );
    }
    return copy;
  }, [results.docs, yearStart, yearEnd, sortBy]);

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  function handleSubmit(e) {
    e.preventDefault();
    setPage(1);
    setSelected(null);
  }

  function toggleFavorite(key, book) {
    setFavorites((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = book;
      return next;
    });
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Book Finder</h1>
        <button
          className={`tab-btn ${showFavorites ? "" : "is-active"}`}
          onClick={() => setShowFavorites(false)}
        >
          Search
        </button>
        <button
          className={`tab-btn ${showFavorites ? "is-active" : ""}`}
          onClick={() => setShowFavorites(true)}
        >
          Favorites ({Object.keys(favorites).length})
        </button>
      </header>

      <main>
        {!showFavorites && (
          <form className="search" onSubmit={handleSubmit} role="search">
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by title..."
              aria-label="Search books by title"
            />
            <input
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by author"
              aria-label="Filter by author"
            />
            <input
              value={yearStart}
              onChange={(e) => setYearStart(e.target.value)}
              placeholder="Year from"
              inputMode="numeric"
              aria-label="Year from"
              style={{ maxWidth: 110 }}
            />
            <input
              value={yearEnd}
              onChange={(e) => setYearEnd(e.target.value)}
              placeholder="Year to"
              inputMode="numeric"
              aria-label="Year to"
              style={{ maxWidth: 110 }}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort results"
            >
              <option value="relevance">Relevance</option>
              <option value="title">Title A→Z</option>
              <option value="year_desc">Year ↓</option>
              <option value="year_asc">Year ↑</option>
            </select>
            <button type="submit">Search</button>
          </form>
        )}

        {!showFavorites && loading && <div className="status">Loading…</div>}
        {!showFavorites && error && !loading && (
          <div className="status error">{error}</div>
        )}

        {!showFavorites && !loading && !error && (
          <>
            <div className="toolbar">
              <div className="count">
                {results.total
                  ? `${results.total.toLocaleString()} results`
                  : ""}
              </div>
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Prev
                  </button>
                  <span className="page-indicator">
                    Page {page} / {totalPages}
                  </span>
                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            <ResultsList
              books={filteredAndSortedDocs}
              onSelect={setSelected}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          </>
        )}

        {showFavorites && (
          <>
            <div className="toolbar">
              <div className="count">{Object.keys(favorites).length} saved</div>
            </div>
            <ResultsList
              books={Object.values(favorites)}
              onSelect={setSelected}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          </>
        )}
      </main>

      <DetailsModal book={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
