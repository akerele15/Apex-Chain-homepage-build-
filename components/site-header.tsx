import Link from 'next/link'
import { BrandWordmark } from '@/components/brand'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest-foreground/10 bg-forest">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <BrandWordmark />
        <nav aria-label="Account" className="flex items-center gap-2 md:gap-4">
          <Link
            href="/auth/login"
            className="rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime"
          >
            Sign in
          </Link>
          <Link
            href="/auth/sign-up"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  )
}
