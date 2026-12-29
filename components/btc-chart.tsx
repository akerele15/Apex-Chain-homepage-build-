'use client'

import { useEffect, useRef } from 'react'

export function BtcChart() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || container.querySelector('script')) return
    container.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>'
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: 'BITSTAMP:BTCEUR',
      interval: '60',
      timezone: 'Etc/UTC',
      theme: 'light',
      style: '1',
      locale: 'en',
      allow_symbol_change: false,
      hide_side_toolbar: true,
      support_host: 'https://www.tradingview.com',
    })
    container.appendChild(script)
  }, [])

  return (
    <section aria-labelledby="chart-heading" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <div className="mb-6 flex flex-col gap-2">
        <h2 id="chart-heading" className="text-2xl font-bold tracking-tight text-forest md:text-3xl">
          Bitcoin / Euro
        </h2>
        <p className="text-muted-foreground">BTC/EUR from Bitstamp, charted live by TradingView.</p>
      </div>
      <div className="h-[420px] overflow-hidden rounded-2xl bg-card shadow-soft md:h-[520px]">
        <div ref={containerRef} className="tradingview-widget-container h-full w-full" />
      </div>
    </section>
  )
}
