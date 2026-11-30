import Link from "next/link"
import { client } from "@/lib/deesse-client"

export const dynamic = "force-dynamic"

export default async function BlogPage() {
  const posts = await client.api.blog.published.list({ limit: 50 })
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-16">
      <Link href="/">Home</Link>
      <h1 className="text-4xl font-bold">Blog</h1>
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.id}>
            <Link className="text-2xl font-semibold" href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
