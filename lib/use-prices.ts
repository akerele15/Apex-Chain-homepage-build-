'use client'

import useSWR from 'swr'

export const COINS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'ripple', name: 'XRP', symbol: 'XRP' },
  { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
  { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
] as const

type RawQuote = { usd: number; eur: number; usd_24h_change: number; eur_24h_change: number }
type PriceResponse = { prices: Record<string, RawQuote>; updatedAt: string }

export type CoinQuote = {
  id: string
  name: string
  symbol: string
  usd: number | null
  eur: number | null
  change: number | null
}

const fetcher = async (url: string): Promise<PriceResponse> => {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to load prices')
  return res.json()
}

export function usePrices() {
  const { data, error, isLoading } = useSWR('/api/prices', fetcher, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
    keepPreviousData: true,
  })

  const quotes: CoinQuote[] = COINS.map((coin) => {
    const raw = data?.prices?.[coin.id]
    return {
      ...coin,
      usd: raw?.usd ?? null,
      eur: raw?.eur ?? null,
      change: raw?.usd_24h_change ?? null,
    }
  })

  return { quotes, updatedAt: data?.updatedAt ?? null, error, isLoading }
}

function formatMoney(value: number | null, currency: 'USD' | 'EUR') {
  if (value === null) return '—'
  const digits = value < 1 ? 4 : 2
  return new Intl.NumberFormat(currency === 'USD' ? 'en-US' : 'en-IE', {
    style: 'currency',
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export const formatUsd = (value: number | null) => formatMoney(value, 'USD')
export const formatEur = (value: number | null) => formatMoney(value, 'EUR')

export function formatChange(value: number | null) {
  if (value === null) return '—'
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function formatTime(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}
