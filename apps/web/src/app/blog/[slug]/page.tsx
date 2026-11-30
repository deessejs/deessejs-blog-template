import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { client } from "@/lib/deesse-client"

export const dynamic = "force-dynamic"

type Props = { params: Promise<{ slug: string }> }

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
    <article className="prose mx-auto max-w-3xl px-6 py-16">
      <h1>{post.title}</h1>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
    </article>
  )
}
