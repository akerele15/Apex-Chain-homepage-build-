import Image from 'next/image'
import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Image src="/images/apex-chain-logo.jpg" alt="" width={64} height={64} className="size-16 rounded-xl" />
            <span className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tight">APEX CHAIN</span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-lime">DIGITAL STOCK EXCHANGE</span>
            </span>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-lime">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-lime">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/auth/sign-up" className="hover:text-lime">
                  Open an account
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="max-w-3xl text-sm leading-relaxed text-forest-muted">
          <strong className="font-semibold text-forest-foreground">Risk warning:</strong> Crypto assets are highly
          volatile and you can lose all of the money you put in. Prices and information on this site are for
          information only and are not financial advice.
        </p>
        <p className="border-t border-forest-foreground/10 pt-6 text-xs text-forest-muted">
          {'© 2026 Apex Chain Digital Stock Exchange. All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}
