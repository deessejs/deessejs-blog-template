import { headers } from "next/headers"
import { deesse } from "@workspace/deessejs"

export async function getPublishedPosts(requestHeaders?: Headers, runtime = deesse) {
  return runtime.api.blog.published.list({
    input: { limit: 50 },
    headers: requestHeaders ?? (await headers()),
  })
}

export async function getPublishedPostBySlug(
  slug: string,
  requestHeaders?: Headers,
  runtime = deesse,
) {
  return runtime.api.blog.published.getBySlug({
    input: { slug },
    headers: requestHeaders ?? (await headers()),
  })
}
