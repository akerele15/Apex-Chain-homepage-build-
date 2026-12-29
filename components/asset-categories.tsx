import { Bitcoin, Building2, Car, LineChart, Wheat } from 'lucide-react'
import { ComingSoon } from '@/components/brand'

export const CATEGORIES = [
  {
    name: 'Cryptocurrency',
    icon: Bitcoin,
    description: 'Digital currencies such as Bitcoin and Ethereum that run on public blockchain networks.',
  },
  {
    name: 'Stocks',
    icon: LineChart,
    description: 'Shares represent part ownership of a listed company and trade on regulated exchanges.',
  },
  {
    name: 'Real Estate',
    icon: Building2,
    description: 'Property such as homes, offices and land. Values depend on location, demand and interest rates.',
  },
  {
    name: 'Agriculture',
    icon: Wheat,
    description: 'Farming and food commodities such as wheat, corn and coffee, affected by weather and supply.',
  },
  {
    name: 'Automobiles',
    icon: Car,
    description: 'The car industry, from manufacturers to dealers, shaped by consumer demand and new technology.',
  },
] as const

export function AssetCategories() {
  return (
    <section aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <div className="flex flex-col gap-2 pb-6">
        <h2 id="categories-heading" className="text-2xl font-bold tracking-tight text-forest md:text-3xl">
          Explore asset categories
        </h2>
        <p className="text-muted-foreground">Learn about different asset types. These categories are not yet available.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map(({ name, icon: Icon, description }) => (
          <li key={name} className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <ComingSoon />
            </div>
            <h3 className="text-lg font-semibold text-forest">{name}</h3>
            <p className="leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
