import { notFound } from "next/navigation";
import { getBlogPostByAlias, getBlogPosts } from "../../../lib/contentful";
import BlogPost from "../../../components/blog-post";

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.filter(post => post.pathAlias).map(post => ({ slug: post.pathAlias }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPostByAlias(slug);
  if (!post) notFound();

  return <BlogPost post={post} />;
}
