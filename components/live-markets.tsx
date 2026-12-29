import { MarketsTable } from '@/components/markets-table'

export function LiveMarkets() {
  return (
    <section id="markets" aria-labelledby="markets-heading" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 md:px-6">
      <div className="flex flex-col gap-2 pb-6">
        <h2 id="markets-heading" className="text-2xl font-bold tracking-tight text-forest md:text-3xl">
          Live markets
        </h2>
        <p className="text-muted-foreground">Current prices in US dollars and euros with the 24 hour change.</p>
      </div>
      <MarketsTable caption="Live crypto market prices in USD and EUR" />
    </section>
  )
}
