import { AssetCategories } from '@/components/asset-categories'
import { BtcCarousel } from '@/components/btc-carousel'
import { BtcChart } from '@/components/btc-chart'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/hero'
import { HowItWorks, WhyApex } from '@/components/info-sections'
import { LiveMarkets } from '@/components/live-markets'
import { PriceTicker } from '@/components/price-ticker'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <>
      <PriceTicker />
      <SiteHeader />
      <main>
        <Hero />
        <BtcCarousel />
        <BtcChart />
        <LiveMarkets />
        <AssetCategories />
        <HowItWorks />
        <WhyApex />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
