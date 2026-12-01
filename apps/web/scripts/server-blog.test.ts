import assert from "node:assert/strict"
import test from "node:test"
import { getPublishedPostBySlug, getPublishedPosts } from "../src/lib/server-blog"

const publishedPost = {
  id: "post-1",
  title: "Published story",
  slug: "published-story",
  excerpt: null,
  content: "Story body",
  publishedAt: new Date("2026-11-30T12:00:00.000Z"),
}

test("published Blog procedures receive the original request headers", async () => {
  const requestHeaders = new Headers({
    cookie: "better-auth.session_token=session-token",
    "x-forwarded-host": "blog.example.test",
  })
  const calls: Array<{ procedure: string; input: unknown; headers: HeadersInit }> = []
  const runtime = {
    api: {
      blog: {
        published: {
          list: async (options: { input: unknown; headers: HeadersInit }) => {
            calls.push({ procedure: "list", ...options })
            return [publishedPost]
          },
          getBySlug: async (options: { input: unknown; headers: HeadersInit }) => {
            calls.push({ procedure: "getBySlug", ...options })
            return (options.input as { slug: string }).slug === publishedPost.slug
              ? publishedPost
              : null
          },
        },
      },
    },
  } as never

  assert.deepEqual(await getPublishedPosts(requestHeaders, runtime), [publishedPost])
  assert.equal(await getPublishedPostBySlug("draft-story", requestHeaders, runtime), null)
  assert.equal(
    await getPublishedPostBySlug("published-story", requestHeaders, runtime),
    publishedPost,
  )

  assert.deepEqual(
    calls.map(({ procedure, input }) => ({ procedure, input })),
    [
      { procedure: "list", input: { limit: 50 } },
      { procedure: "getBySlug", input: { slug: "draft-story" } },
      { procedure: "getBySlug", input: { slug: "published-story" } },
    ],
  )
  for (const call of calls) assert.equal(call.headers, requestHeaders)
})
