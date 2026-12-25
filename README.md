# Maija Barnett Author Site

This site uses Next.js App Router. Pages render on the server, and Contentful
content is fetched with tagged server-side caching.

## Development

Install dependencies and run the development server:

```shell
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000). Set
`CONTENTFUL_SPACEID` and `CONTENTFUL_ACCESS_TOKEN` in `.env.local`; Next.js also
loads `.env.development` when running in development mode.

## Production

```shell
npm run build
npm start
```

## Content cache invalidation

`POST /api/cache/revalidate` immediately expires one or more Contentful cache
tags. Set server-side `API_CACHE_TOKEN` in `.env.local` and your deployment
environment, then send it as a Basic authorization token. The token is the raw
secret value (not base64-encoded):

```shell
curl --location http://localhost:3000/api/cache/revalidate \
  -H "Authorization: Basic $API_CACHE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tags":["contentful-books","contentful-blog-posts"]}'
```

`POST /api/clear-cache` remains available as an alias.

Supported tags are `contentful-books`, `contentful-pages`, `contentful-events`,
`contentful-blog-posts`, and `contentful-social-media`. The secret must be set
in the deployment environment and must not use a `NEXT_PUBLIC_` prefix.
