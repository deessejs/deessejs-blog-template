import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { client } from "@/lib/deesse-client"

type Props = { params: Promise<{ slug: string }> }
export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await client.api.blog.published.getBySlug({ slug }).catch(() => null)
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {}
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await client.api.blog.published.getBySlug({ slug }).catch(() => null)
  if (!post) notFound()
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-20">
      <Link
        className="text-sm font-medium text-muted-foreground hover:text-foreground"
        href="/blog"
      >
        ← All stories
      </Link>
      <header className="mt-10 border-b pb-8">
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
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
        {post.excerpt && (
          <p className="mt-5 text-xl leading-8 text-muted-foreground">{post.excerpt}</p>
        )}
      </header>
      <div className="markdown-content mt-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
    </article>
  )
}
