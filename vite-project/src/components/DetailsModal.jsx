export default function DetailsModal({ book, onClose }) {
  if (!book) return null;
  const subjects = Array.isArray(book.subject) ? book.subject.slice(0, 10) : [];
  const author = Array.isArray(book.author_name)
    ? book.author_name.join(", ")
    : book.author_name || "Unknown";

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label="Book details"
      onClick={onClose}
    >
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{book.title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="modal__body">
          <div className="modal__row">
            <strong>Author:</strong> {author}
          </div>
          {book.first_publish_year && (
            <div className="modal__row">
              <strong>First published:</strong> {book.first_publish_year}
            </div>
          )}
          {subjects.length > 0 && (
            <div className="modal__row">
              <strong>Subjects:</strong> {subjects.join(", ")}
            </div>
          )}
          {book.edition_count && (
            <div className="modal__row">
              <strong>Editions:</strong> {book.edition_count}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
