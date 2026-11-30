import Link from "next/link"
import { AccountMenu } from "@/components/account-menu"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@workspace/ui/components/button"
import { siteName } from "@/lib/site"

type Props = { authenticated: boolean; isAdmin: boolean }

export function SiteHeader({ authenticated, isAdmin }: Props) {
  return (
    <header className="border-b bg-background/90">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <div className="flex items-center gap-8">
          <Link className="font-semibold tracking-tight" href="/">
            {siteName}
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground" href="/blog">
            Blog
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <Button asChild variant="ghost">
              <Link href="/admin">Admin Panel</Link>
            </Button>
          )}
          {authenticated ? (
            <AccountMenu />
          ) : (
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
          )}
          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  )
}
