'use client'

import { ChangeBadge } from '@/components/brand'
import { formatEur, formatTime, formatUsd, usePrices } from '@/lib/use-prices'

export function MarketsTable({ caption }: { caption: string }) {
  const { quotes, updatedAt, error } = usePrices()

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium md:px-6">
                Coin
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium md:px-6">
                Price USD
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium md:px-6">
                Price EUR
              </th>
              <th scope="col" className="px-4 py-3 text-right font-medium md:px-6">
                24h
              </th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((q) => (
              <tr key={q.id} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-4 font-normal md:px-6">
                  <span className="flex flex-col">
                    <span className="font-semibold text-forest">{q.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{q.symbol}</span>
                  </span>
                </th>
                <td className="px-4 py-4 text-right font-mono tabular-nums md:px-6">{formatUsd(q.usd)}</td>
                <td className="px-4 py-4 text-right font-mono tabular-nums md:px-6">{formatEur(q.eur)}</td>
                <td className="px-4 py-4 text-right md:px-6">
                  <ChangeBadge value={q.change} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground md:px-6">
        {error
          ? 'Live prices are temporarily unavailable. Retrying every 60 seconds.'
          : `Prices from CoinGecko. Last updated ${formatTime(updatedAt)}, refreshed every 60 seconds.`}
      </p>
    </div>
  )
}
