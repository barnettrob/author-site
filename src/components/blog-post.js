import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function BlogPost({ post }) {
  return (
    <div className="blog-post">
      {post.blogImage?.url && (
        <img
          src={post.blogImage.url}
          alt={post.blogImage.description || post.title}
        />
      )}
      <h1>{post.title}</h1>
      {post.createdAt && (
        <p className="text-muted">
          {new Date(post.createdAt).toLocaleDateString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
          })}
        </p>
      )}
      <div>{documentToReactComponents(post.body)}</div>
    </div>
  );
}
