import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BrandWordmark } from '@/components/brand'

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="bg-forest">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <BrandWordmark />
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Home
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-start justify-center px-4 py-10 md:items-center md:py-16">
        <div className="flex w-full max-w-md flex-col gap-6 rounded-2xl bg-card p-6 shadow-soft md:p-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-balance text-2xl font-bold tracking-tight text-forest">{title}</h1>
            {description ? <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
          </div>
          {children}
          {footer ? <div className="text-center text-sm text-muted-foreground">{footer}</div> : null}
        </div>
      </main>
    </div>
  )
}

export function Field({
  id,
  label,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-forest">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="h-11 rounded-lg border border-input bg-card px-3 text-base text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
        aria-describedby={hint ? `${id}-hint` : undefined}
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  )
}

export function FormMessage({ tone, children }: { tone: 'error' | 'success'; children: React.ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={
        tone === 'error'
          ? 'rounded-lg bg-loss/10 px-3 py-2 text-sm text-loss'
          : 'rounded-lg bg-primary/10 px-3 py-2 text-sm text-forest'
      }
    >
      {children}
    </p>
  )
}

export function authRedirectUrl(next?: string) {
  const base = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`
  if (!next) return base
  const url = new URL(base)
  url.searchParams.set('next', next)
  return url.toString()
}
