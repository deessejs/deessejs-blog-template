import assert from "node:assert/strict"
import test from "node:test"
import { os } from "@orpc/server"
import { getPublishedPosts } from "../src/lib/server-blog"

const database = { marker: "test-database" }
const serverRouter = os.router({
  blog: os.router({
    published: os.router({
      list: os.handler((options) => {
        const context = options.context as unknown as {
          database: typeof database
          user: null
          session: null
          request: Request
        }
        const input = options.input as { limit: number }
        assert.equal(context.database, database)
        assert.equal(context.user, null)
        assert.equal(context.session, null)
        assert.equal(context.request.url, "https://deesse-server-component.invalid/blog")
        assert.equal(input.limit, 50)
        return [{ id: "post-1", title: "Server call" }]
      }),
    }),
  }),
})
const runtime = {
  auth: { api: { getSession: async () => null } },
  database,
  api: { router: serverRouter },
} as never

test("published RSC reads call the typed runtime router without loopback fetch", async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (input) => {
    throw new Error(`unexpected network fetch: ${String(input)}`)
  }
  try {
    const posts = await getPublishedPosts(
      new Headers({ "x-forwarded-host": "blog.example.test" }),
      runtime,
    )
    assert.deepEqual(posts, [{ id: "post-1", title: "Server call" }])
  } finally {
    globalThis.fetch = originalFetch
  }
})
