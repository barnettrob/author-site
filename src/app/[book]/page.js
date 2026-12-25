import { notFound } from "next/navigation";
import Books from "../../components/books";
import { getBooks } from "../../lib/contentful";

const BOOK_PATHS = new Set([
  "heart-like-a-broken-arrow",
  "in-the-minds-of-wolves",
  "like-water-for-dragons",
  "my-fake-sea",
  "reaching-for-venus",
  "song-im-in",
]);

export function generateStaticParams() {
  return [...BOOK_PATHS].map(book => ({ book }));
}

export const revalidate = 3600;

export default async function BookPage({ params }) {
  const { book: slug } = await params;
  if (!BOOK_PATHS.has(slug)) notFound();

  const books = await getBooks();
  const title = {
    "heart-like-a-broken-arrow": "Heart Like a Broken Arrow",
    "in-the-minds-of-wolves": "In the Minds of Wolves",
    "like-water-for-dragons": "Like Water for Dragons",
    "my-fake-sea": "My Fake Sea",
    "reaching-for-venus": "Reaching for Venus",
    "song-im-in": "The Song I'm In",
  }[slug];
  const book = books.find(entry => entry.title === title);
  if (!book) notFound();

  return <Books book={book} />;
}
