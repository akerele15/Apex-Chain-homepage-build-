'use client'

import { ChangeBadge } from '@/components/brand'
import { formatEur, formatTime, formatUsd, usePrices } from '@/lib/use-prices'

export function PriceTicker() {
  const { quotes, updatedAt, error } = usePrices()

  const items = quotes.map((q) => (
    <li key={q.id} className="flex shrink-0 items-center gap-2 px-5 font-mono text-sm">
      <span className="font-semibold">{q.symbol}</span>
      <span className="tabular-nums">{formatUsd(q.usd)}</span>
      <span className="tabular-nums text-forest-muted">{formatEur(q.eur)}</span>
      <ChangeBadge value={q.change} />
    </li>
  ))

  return (
    <div className="relative z-50 flex items-stretch bg-forest text-forest-foreground" aria-label="Live crypto prices">
      <div className="z-10 flex shrink-0 items-center gap-2 border-r border-forest-foreground/10 bg-forest px-3 py-2 text-xs">
        <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
        <span className="font-semibold">LIVE</span>
        <span className="hidden font-mono text-forest-muted sm:inline">
          {error ? 'Offline' : `Updated ${formatTime(updatedAt)}`}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden py-2">
        <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
          <ul className="flex">{items}</ul>
          <ul className="flex" aria-hidden="true">
            {items}
          </ul>
        </div>
      </div>
    </div>
  )
}
