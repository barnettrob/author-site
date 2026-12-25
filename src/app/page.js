import Link from "next/link";
import { getBooks } from "../lib/contentful";

export const revalidate = 3600;

export default async function HomePage() {
  const books = await getBooks();

  return (
    <>
      <div className="p-4">Available for order</div>
      <div className="row d-flex justify-content-center books-front-display">
        {books.map(book => (
          <div className="col col-width-responsive" key={book.id}>
            <div className="w-100">
              <div className="mx-4 front-margin-responsive">
                <div className="shadow-lg shadow-lg-responsive">
                  {book.urlPath && book.bookCover?.url ? (
                    <Link href={book.urlPath}>
                      <img
                        className="book-cover"
                        src={book.bookCover.url}
                        alt={book.bookCover.description || book.title}
                        style={{ height: 360 }}
                      />
                    </Link>
                  ) : book.title ? (
                    <Link href={book.urlPath || "#"}>{book.title}</Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
