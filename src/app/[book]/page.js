import { notFound } from "next/navigation";
import Books from "../../components/books";
import { getBooks } from "../../lib/contentful";

function getBookSlug(urlPath) {
  if (typeof urlPath !== "string") return null;

  const segments = urlPath.split("/").filter(Boolean);
  return segments.length === 1 ? segments[0] : null;
}

export async function generateStaticParams() {
  const books = await getBooks();
  return books
    .map(book => getBookSlug(book.urlPath))
    .filter(Boolean)
    .map(book => ({ book }));
}

export const revalidate = 3600;
export const dynamicParams = true;

export default async function BookPage({ params }) {
  const { book: slug } = await params;

  const books = await getBooks();
  const book = books.find(entry => getBookSlug(entry.urlPath) === slug);
  if (!book) notFound();

  return <Books book={book} />;
}
