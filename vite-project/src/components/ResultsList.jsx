import BookCard from "./BookCard";

export default function ResultsList({
  books,
  onSelect,
  onToggleFavorite,
  favorites,
}) {
  if (!books || books.length === 0) {
    return <div className="empty">No results</div>;
  }
  return (
    <div className="results-grid">
      {books.map((b) => (
        <BookCard
          key={b.key || `${b.title}-${b.first_publish_year}`}
          book={b}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
          isFavorite={Boolean(
            favorites[b.key || `${b.title}-${b.first_publish_year}`]
          )}
        />
      ))}
    </div>
  );
}
