import { getBlogPosts } from "../../lib/contentful";
import BlogList from "../../components/blog-list";

export const revalidate = 3600;

export default async function BlogsPage() {
  const posts = await getBlogPosts();
  return <BlogList posts={posts} currentPage={1} pageCount={Math.ceil(posts.length / 2)} />;
}
