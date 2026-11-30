import { createRouterClient } from "@orpc/server"
import { headers } from "next/headers"
import { deesse } from "@workspace/deessejs"

const SERVER_COMPONENT_URL = "https://deesse-server-component.invalid/blog"

export async function createBlogRouterClient(requestHeaders: Headers, runtime = deesse) {
  const session = await runtime.auth.api.getSession({ headers: requestHeaders })
  // oRPC procedures receive a Request in context; direct router calls never fetch this URL.
  const request = new Request(SERVER_COMPONENT_URL, { headers: requestHeaders })
  return createRouterClient(runtime.api.router, {
    context: {
      database: runtime.database,
      request,
      headers: requestHeaders,
      user: session?.user ?? null,
      session: session?.session ?? null,
    },
  })
}

export async function getPublishedPosts(requestHeaders?: Headers, runtime = deesse) {
  const caller = await createBlogRouterClient(requestHeaders ?? (await headers()), runtime)
  return caller.blog.published.list({ limit: 50 })
}

export async function getPublishedPostBySlug(
  slug: string,
  requestHeaders?: Headers,
  runtime = deesse,
) {
  const caller = await createBlogRouterClient(requestHeaders ?? (await headers()), runtime)
  return caller.blog.published.getBySlug({ slug })
}
