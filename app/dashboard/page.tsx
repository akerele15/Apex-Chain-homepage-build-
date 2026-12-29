import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { BrandWordmark } from '@/components/brand'
import { KycPanel, ProfileCard, SignOutButton, type KycStatus } from '@/components/account-panels'
import { AccountOverview, BitcoinRates, CategoryList, Portfolio, Watchlist } from '@/components/dashboard-panels'
import { MarketsTable } from '@/components/markets-table'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Dashboard | Apex Chain Digital Stock Exchange',
  description: 'Your Apex Chain account with live USD and EUR crypto prices.',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, role, kyc_status')
    .eq('id', user.id)
    .maybeSingle()

  const fullName = profile?.full_name ?? (user.user_metadata?.full_name as string | undefined) ?? null
  const email = profile?.email || user.email || ''
  const kycStatus = (profile?.kyc_status ?? 'not_started') as KycStatus
  const firstName = fullName?.split(' ')[0]

  return (
    <>
      <header className="sticky top-0 z-40 bg-forest">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-6">
          <BrandWordmark />
          <nav aria-label="Dashboard" className="flex items-center gap-1 md:gap-3">
            {profile?.role === 'admin' ? (
              <Link href="/admin" className="rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime">
                Admin
              </Link>
            ) : null}
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime sm:flex"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-forest md:text-3xl">
            {firstName ? `Welcome, ${firstName}` : 'Dashboard'}
          </h1>
          <p className="break-all text-sm text-muted-foreground">Signed in as {email}</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AccountOverview />
          </div>
          <BitcoinRates />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <ProfileCard fullName={fullName} email={email} />
          <KycPanel status={kycStatus} />
        </div>
        <section aria-labelledby="dash-markets-heading" className="flex flex-col gap-4">
          <h2 id="dash-markets-heading" className="text-lg font-semibold text-forest">
            Markets
          </h2>
          <MarketsTable caption="Market prices in USD and EUR" />
        </section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Portfolio />
          <Watchlist />
          <CategoryList />
        </div>
      </main>
    </>
  )
}
