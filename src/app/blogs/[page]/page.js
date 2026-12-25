import { notFound } from "next/navigation";
import { getBlogPosts } from "../../../lib/contentful";
import BlogList from "../../../components/blog-list";

export const revalidate = 3600;

export async function generateStaticParams() {
  const pageCount = Math.ceil((await getBlogPosts()).length / 2);
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export default async function PaginatedBlogsPage({ params }) {
  const { page: pageParam } = await params;
  const currentPage = Number(pageParam);
  const posts = await getBlogPosts();
  const pageCount = Math.ceil(posts.length / 2);

  if (!Number.isInteger(currentPage) || currentPage < 2 || currentPage > pageCount) {
    notFound();
  }

  return <BlogList posts={posts} currentPage={currentPage} pageCount={pageCount} />;
}
