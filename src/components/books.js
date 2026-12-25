import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

function getEmbedUrl(embed) {
  if (typeof embed !== "string") return null;
  return embed.match(/\bsrc=["']([^"']+)["']/i)?.[1] || null;
}

export default function Books({ book }) {
  const embedUrl = getEmbedUrl(book.amazonEmbed);
  const amazonLabel = book.amazonLabel || "Order on Amazon";
  const publishDate = book.publishDate ? new Date(book.publishDate) : null;

  return (
    <div className="py-4 container-sm">
      <div className="text-center">
        {book.amazonLink && embedUrl ? (
          <>
            <a href={book.amazonLink}>
              <iframe
                title={`${book.title} Amazon preview`}
                sandbox="allow-scripts allow-same-origin allow-popups"
                width="336"
                height="550"
                allowFullScreen
                style={{ maxWidth: "100%" }}
                src={embedUrl}
              />
            </a>
            <div className="text-center">
              <a href={book.amazonLink} className="btn btn-outline-primary mt-2">
                {amazonLabel}
              </a>
            </div>
          </>
        ) : book.amazonLink && book.bookCover?.url ? (
          <>
            <a href={book.amazonLink}>
              <img
                className="book-cover book-detail-cover"
                src={book.bookCover.url}
                alt={book.bookCover.description || book.title}
              />
            </a>
            <div className="text-center">
              <a href={book.amazonLink} className="btn btn-outline-primary mt-2">
                {amazonLabel}
              </a>
            </div>
          </>
        ) : book.bookCover?.url ? (
          <img
            className="book-cover book-detail-cover"
            src={book.bookCover.url}
            alt={book.bookCover.description || book.title}
          />
        ) : null}
      </div>
      {book.title && <div className="py-4">{book.title}</div>}
      {publishDate && publishDate > new Date() && (
        <div className="fs-6 fw-semibold publish-date">
          Available on{" "}
          {publishDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      )}
      {book.publisherReference && (
        <div className="text-muted fs-6 py-3">
          <span className="me-2 text-black">Publishing House:</span>
          <a href={book.publisherReference.url} className="bn">
            {book.publisherReference.name}
          </a>
        </div>
      )}
      {book.synopsis && (
        <div className="text-muted fs-5">
          {documentToReactComponents(book.synopsis)}
        </div>
      )}
      {book.barnesAndNobleLink && (
        <div className="fs-6 text-center py-3">
          Also available at{" "}
          <a href={book.barnesAndNobleLink} className="bn">
            Barnes &amp; Noble
          </a>
        </div>
      )}
    </div>
  );
}
