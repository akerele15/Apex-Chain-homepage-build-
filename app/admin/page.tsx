import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { BrandWordmark } from '@/components/brand'
import { SignOutButton, type KycStatus } from '@/components/account-panels'
import { AdminUsers, type AdminUser } from '@/components/admin-users'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Admin | Apex Chain Digital Stock Exchange',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/')

  const { data: me } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle()
  if (me?.role !== 'admin') redirect('/')

  const { data, count } = await supabase
    .from('profiles')
    .select('id, full_name, email, created_at, kyc_status', { count: 'exact' })
    .order('created_at', { ascending: false })

  const users: AdminUser[] = (data ?? []).map((row) => ({
    id: row.id as string,
    fullName: (row.full_name as string | null) ?? null,
    email: row.email as string,
    createdAt: row.created_at as string,
    kycStatus: row.kyc_status as KycStatus,
  }))

  return (
    <>
      <header className="sticky top-0 z-40 bg-forest">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-6">
          <BrandWordmark />
          <nav aria-label="Admin" className="flex items-center gap-1 md:gap-3">
            <Link href="/dashboard" className="rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime">
              Dashboard
            </Link>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10">
        <h1 className="text-2xl font-bold tracking-tight text-forest md:text-3xl">Admin</h1>
        <section aria-labelledby="total-heading" className="flex flex-col gap-1 rounded-2xl bg-forest p-6 text-forest-foreground shadow-soft">
          <h2 id="total-heading" className="text-sm font-medium text-forest-muted">
            Total registered users
          </h2>
          <p className="font-mono text-4xl font-semibold tabular-nums">{count ?? users.length}</p>
        </section>
        <AdminUsers users={users} />
      </main>
    </>
  )
}
