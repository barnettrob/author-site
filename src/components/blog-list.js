import Link from "next/link";
import { Pagination } from "./pagination";

const postsPerPage = 2;

function formatDate(value) {
  return value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      })
    : "";
}

export default function BlogList({ posts, currentPage, pageCount }) {
  const visiblePosts = posts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  return (
    <div className="blogs">
      <h1 className="text-center pt-5">Blogs</h1>
      {visiblePosts.map(post => (
        <div key={post.id}>
          <Link href={`/blog/${post.pathAlias}`} className="text-dark text-decoration-none">
            <div className="card my-5 shadow bg-body rounded">
              {post.blogImage?.url && (
                <img
                  className="card-img-top"
                  src={post.blogImage.url}
                  alt={post.blogImage.description || post.title}
                />
              )}
              <div className="card-body">
                <h6 className="card-subtitle">{formatDate(post.createdAt)}</h6>
                <h2 className="card-title fs-3">{post.title}</h2>
                <p className="card-text text-muted">
                  {post.shortDescription}
                </p>
              </div>
            </div>
          </Link>
        </div>
      ))}
      {pageCount > 1 && (
        <Pagination pageInfo={{ currentPage, pageCount }} />
      )}
    </div>
  );
}
