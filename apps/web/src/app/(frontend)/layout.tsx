import { headers } from "next/headers"
import type { ReactNode } from "react"
import { deesse } from "@workspace/deessejs"
import { SiteHeader } from "@/components/site-header"

export const dynamic = "force-dynamic"

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const session = await deesse.auth.api.getSession({ headers: await headers() })
  return (
    <>
      <SiteHeader
        authenticated={Boolean(session)}
        isAdmin={Boolean(session && "role" in session.user && session.user.role === "admin")}
      />
      {children}
    </>
  )
}
