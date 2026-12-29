import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-4 pb-12 pt-10 md:px-6 md:pb-16 md:pt-16">
      <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:gap-12">
        <div className="flex flex-1 flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-medium text-forest shadow-soft">
            <span className="size-2 rounded-full bg-sky" aria-hidden="true" />
            Live USD and EUR prices
          </span>
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-bold leading-tight tracking-tight text-forest md:text-5xl lg:text-6xl"
          >
            Buy and sell digital assets with clear prices
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            See the live price and the fee before you confirm. Trade Bitcoin, Ethereum and other major assets in US
            dollars and euros from one simple account.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/auth/sign-up"
              className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
            >
              Open an account
            </Link>
            <Link
              href="#markets"
              className="rounded-lg px-6 py-3 text-center font-semibold text-forest hover:bg-secondary"
            >
              View live markets
            </Link>
          </div>
        </div>
        <div className="w-full max-w-xs flex-1 md:max-w-md">
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <Image
              src="/images/apex-chain-logo.jpg"
              alt="Apex Chain logo, Connecting beyond limits"
              width={1600}
              height={1600}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
