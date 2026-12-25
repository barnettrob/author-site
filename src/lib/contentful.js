const CONTENTFUL_TAGS = {
  books: "contentful-books",
  pages: "contentful-pages",
  events: "contentful-events",
  blogPosts: "contentful-blog-posts",
  socialMedia: "contentful-social-media",
};

function getContentfulConfig() {
  const spaceId = process.env.CONTENTFUL_SPACEID;
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

  if (!spaceId || !accessToken) {
    throw new Error("CONTENTFUL_SPACEID and CONTENTFUL_ACCESS_TOKEN must be set.");
  }

  return {
    spaceId,
    accessToken,
    environment: process.env.CONTENTFUL_ENVIRONMENT || "master",
  };
}

function resolveContentfulRecord(record, includes, ancestors = new Set()) {
  const recordId = record.sys?.id;
  if (recordId && ancestors.has(recordId)) {
    return null;
  }

  const nextAncestors = new Set(ancestors);
  if (recordId) {
    nextAncestors.add(recordId);
  }

  const fields = resolveContentfulValue(record.fields || {}, includes, nextAncestors);
  if (record.sys?.type === "Asset") {
    const assetUrl = fields.file?.url;
    return {
      ...fields,
      url: assetUrl ? (assetUrl.startsWith("//") ? `https:${assetUrl}` : assetUrl) : null,
    };
  }

  return {
    ...fields,
    id: recordId,
    contentful_id: recordId,
    createdAt: record.sys?.createdAt,
  };
}

function resolveContentfulValue(value, includes, ancestors) {
  if (Array.isArray(value)) {
    return value.map(item => resolveContentfulValue(item, includes, ancestors));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  if (value.sys?.type === "Link") {
    const linkedRecord = includes.get(value.sys.id);
    return linkedRecord
      ? resolveContentfulRecord(linkedRecord, includes, ancestors)
      : null;
  }

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      resolveContentfulValue(item, includes, ancestors),
    ])
  );
}

export async function getContentfulEntries(contentType, query, tag) {
  const { spaceId, accessToken, environment } = getContentfulConfig();
  const params = new URLSearchParams({
    content_type: contentType,
    include: "2",
    ...Object.fromEntries(
      Object.entries(query).map(([key, value]) => [key, String(value)])
    ),
  });
  const url = `https://cdn.contentful.com/spaces/${encodeURIComponent(spaceId)}/environments/${encodeURIComponent(environment)}/entries?${params}`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 3600, tags: [tag] },
  });

  if (!response.ok) {
    throw new Error(`Contentful request failed with status ${response.status}.`);
  }

  const data = await response.json();
  const includes = new Map(
    [...(data.includes?.Entry || []), ...(data.includes?.Asset || [])].map(record => [
      record.sys.id,
      record,
    ])
  );

  return data.items.map(item => resolveContentfulRecord(item, includes));
}

export async function getBooks() {
  return getContentfulEntries(
    "book",
    { "fields.show": "true", order: "-fields.publishDate", limit: 1000 },
    CONTENTFUL_TAGS.books
  );
}

export async function getAboutPage() {
  const pages = await getContentfulEntries(
    "page",
    { "fields.title": "About", limit: 1 },
    CONTENTFUL_TAGS.pages
  );
  return pages[0] || null;
}

export async function getEvents() {
  const events = await getContentfulEntries(
    "event",
    { order: "fields.dateTime", limit: 1000 },
    CONTENTFUL_TAGS.events
  );
  return events.filter(event => event.dateTime && new Date(event.dateTime) >= new Date());
}

export async function getBlogPosts() {
  return getContentfulEntries(
    "blogPost",
    { order: "-sys.createdAt", limit: 1000 },
    CONTENTFUL_TAGS.blogPosts
  );
}

export async function getBlogPostByAlias(alias) {
  const posts = await getContentfulEntries(
    "blogPost",
    { "fields.pathAlias": alias, limit: 1 },
    CONTENTFUL_TAGS.blogPosts
  );
  return posts[0] || null;
}

export async function getSocialMedia() {
  return getContentfulEntries(
    "socialMedia",
    { "fields.show": "true", limit: 1000 },
    CONTENTFUL_TAGS.socialMedia
  );
}

export { CONTENTFUL_TAGS };
