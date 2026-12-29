'use client'

import { ArrowDownToLine, ArrowUpFromLine, Wallet } from 'lucide-react'
import { CATEGORY_NAMES } from '@/components/dashboard-data'
import { ChangeBadge, ComingSoon } from '@/components/brand'
import { formatEur, formatTime, formatUsd, usePrices } from '@/lib/use-prices'

function Panel({ title, id, children, className }: { title: string; id: string; children: React.ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={`flex flex-col gap-4 rounded-2xl bg-card p-5 shadow-soft md:p-6 ${className ?? ''}`}>
      <h2 id={id} className="text-lg font-semibold text-forest">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function AccountOverview() {
  return (
    <section
      aria-labelledby="overview-heading"
      className="flex flex-col gap-5 rounded-2xl bg-forest p-6 text-forest-foreground shadow-soft md:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="overview-heading" className="text-sm font-medium text-forest-muted">
          Total balance
        </h2>
        <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-forest">EUR / USD</span>
      </div>
      <p className="flex flex-wrap items-baseline gap-x-3 font-mono text-4xl font-semibold tabular-nums md:text-5xl">
        $0.00 <span className="text-2xl text-forest-muted md:text-3xl">/ €0.00</span>
      </p>
      <p className="text-sm text-forest-muted">
        Available balance <span className="font-mono text-forest-foreground">€0.00</span>
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowDownToLine className="size-4" aria-hidden="true" />
          Deposit
        </button>
        <button
          type="button"
          disabled
          className="flex items-center justify-center gap-2 rounded-lg border border-forest-foreground/30 px-5 py-2.5 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowUpFromLine className="size-4" aria-hidden="true" />
          Withdraw
        </button>
      </div>
      <p className="text-sm text-forest-muted">Not available yet</p>
    </section>
  )
}

export function BitcoinRates() {
  const { quotes, updatedAt, error } = usePrices()
  const btc = quotes[0]
  return (
    <Panel title="Live Bitcoin rates" id="btc-rates-heading">
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1 rounded-xl bg-secondary p-4">
          <span className="text-xs font-medium text-muted-foreground">BTC / USD</span>
          <span className="font-mono text-lg font-semibold tabular-nums text-forest md:text-xl">{formatUsd(btc.usd)}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-secondary p-4">
          <span className="text-xs font-medium text-muted-foreground">BTC / EUR</span>
          <span className="font-mono text-lg font-semibold tabular-nums text-forest md:text-xl">{formatEur(btc.eur)}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          24h change <ChangeBadge value={btc.change} />
        </span>
        <span className="text-xs text-muted-foreground">
          {error ? 'Prices unavailable' : `Updated ${formatTime(updatedAt)}`}
        </span>
      </div>
    </Panel>
  )
}

export function Portfolio() {
  return (
    <Panel title="Portfolio" id="portfolio-heading">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-4 py-10 text-center">
        <Wallet className="size-8 text-sky" aria-hidden="true" />
        <p className="font-medium text-forest">You do not own any assets yet</p>
      </div>
    </Panel>
  )
}

export function Watchlist() {
  const { quotes } = usePrices()
  return (
    <Panel title="Watchlist" id="watchlist-heading">
      <ul className="flex flex-col divide-y divide-border">
        {quotes.map((q) => (
          <li key={q.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <span className="flex flex-col">
              <span className="font-semibold text-forest">{q.symbol}</span>
              <span className="text-xs text-muted-foreground">{q.name}</span>
            </span>
            <span className="flex flex-col items-end font-mono text-sm tabular-nums">
              <span>{formatUsd(q.usd)}</span>
              <span className="text-muted-foreground">{formatEur(q.eur)}</span>
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

export function CategoryList() {
  return (
    <Panel title="Asset categories" id="categories-list-heading">
      <ul className="flex flex-col divide-y divide-border">
        {CATEGORY_NAMES.map((name) => (
          <li key={name} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <span className="font-medium text-forest">{name}</span>
            <ComingSoon />
          </li>
        ))}
      </ul>
    </Panel>
  )
}
