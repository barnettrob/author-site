import { getBlogPosts } from "../lib/contentful";

const siteUrl = "https://maijabarnett.com";

export default async function sitemap() {
  const posts = await getBlogPosts();
  const staticPaths = [
    "/",
    "/about",
    "/events",
    "/heart-like-a-broken-arrow",
    "/in-the-minds-of-wolves",
    "/like-water-for-dragons",
    "/my-fake-sea",
    "/reaching-for-venus",
    "/song-im-in",
  ];

  return [
    ...staticPaths.map(path => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "daily",
      priority: 0.7,
    })),
    ...posts.filter(post => post.pathAlias).map(post => ({
      url: `${siteUrl}/blog/${post.pathAlias}`,
      changeFrequency: "daily",
      priority: 0.7,
    })),
  ];
}
