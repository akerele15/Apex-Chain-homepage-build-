import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatChange } from '@/lib/use-prices'

export function BrandWordmark({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label="Apex Chain Digital Stock Exchange, home"
      className={cn('flex flex-col leading-none text-forest-foreground', className)}
    >
      <span className="text-xl font-bold tracking-tight md:text-2xl">APEX CHAIN</span>
      <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-lime md:text-xs">
        DIGITAL STOCK EXCHANGE
      </span>
    </Link>
  )
}

export function ChangeBadge({ value, className }: { value: number | null; className?: string }) {
  const tone =
    value === null ? 'bg-muted text-muted-foreground' : value >= 0 ? 'bg-lime text-forest' : 'bg-loss text-primary-foreground'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 font-mono text-xs font-medium tabular-nums',
        tone,
        className,
      )}
    >
      <span className="sr-only">{value !== null && value < 0 ? '24 hour change down ' : '24 hour change up '}</span>
      {formatChange(value)}
    </span>
  )
}

export function ComingSoon() {
  return (
    <span className="inline-flex items-center rounded-full bg-sky/10 px-2.5 py-0.5 text-xs font-semibold text-sky">
      Coming soon
    </span>
  )
}
