import { getCoverUrl } from "../services/openLibrary";

export default function BookCard({
  book,
  onSelect,
  onToggleFavorite,
  isFavorite,
}) {
  const title = book.title ?? "Untitled";
  const author = Array.isArray(book.author_name)
    ? book.author_name.join(", ")
    : book.author_name || "Unknown";
  const year = book.first_publish_year ?? "—";
  const cover = getCoverUrl(book.cover_i, "M");
  const key = book.key ?? title;

  return (
    <button
      className="book-card"
      onClick={() => onSelect?.(book)}
      aria-label={`Open details for ${title}`}
    >
      <div className="book-card__media">
        {cover ? (
          <img src={cover} alt={`${title} cover`} loading="lazy" />
        ) : (
          <div className="book-card__placeholder" aria-hidden>
            {title.charAt(0)}
          </div>
        )}
      </div>
      <div className="book-card__body">
        <div className="book-card__title" title={title}>
          {title}
        </div>
        <div className="book-card__meta">
          <span className="book-card__author" title={author}>
            {author}
          </span>
          <span className="book-card__dot">•</span>
          <span className="book-card__year">{year}</span>
        </div>
      </div>
      <div className="book-card__actions">
        <span
          className={`fav ${isFavorite ? "is-fav" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(key, book);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          ★
        </span>
      </div>
    </button>
  );
}
