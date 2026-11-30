import Link from "next/link"
import { client } from "@/lib/deesse-client"

export const dynamic = "force-dynamic"
const PAGE_SIZE = 50

export default async function BlogPage() {
  const posts = await client.api.blog.published.list({ limit: PAGE_SIZE })
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <header className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          The journal
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Latest stories</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Ideas, notes, and perspectives from our corner of the world.
        </p>
      </header>
      {posts.length === 0 ? (
        <section className="mt-14 rounded-2xl border bg-card px-6 py-14 text-center">
          <h2 className="text-xl font-medium">Nothing published yet</h2>
          <p className="mt-2 text-muted-foreground">Check back soon for the first story.</p>
        </section>
      ) : (
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <li
              className="group rounded-2xl border bg-card p-6 transition-colors hover:bg-muted/40 sm:p-8"
              key={post.id}
            >
              {post.publishedAt && (
                <time
                  className="text-sm text-muted-foreground"
                  dateTime={new Date(post.publishedAt).toISOString()}
                >
                  {new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(
                    new Date(post.publishedAt),
                  )}
                </time>
              )}
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                <Link className="after:absolute after:inset-0" href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              {post.excerpt && (
                <p className="mt-3 leading-7 text-muted-foreground">{post.excerpt}</p>
              )}
              <div className="relative mt-6 text-sm font-medium text-primary">
                Read story <span aria-hidden="true">→</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {posts.length === PAGE_SIZE && (
        <p className="mt-8 text-sm text-muted-foreground">Showing the latest {PAGE_SIZE} posts.</p>
      )}
    </main>
  )
}
