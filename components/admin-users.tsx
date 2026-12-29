'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { KycBadge, type KycStatus } from '@/components/account-panels'

export type AdminUser = {
  id: string
  fullName: string | null
  email: string
  createdAt: string
  kycStatus: KycStatus
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })

export function AdminUsers({ users }: { users: AdminUser[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter((u) => (u.fullName ?? '').toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }, [users, query])

  return (
    <section aria-labelledby="users-heading" className="flex flex-col gap-4 rounded-2xl bg-card p-5 shadow-soft md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 id="users-heading" className="text-lg font-semibold text-forest">
          Users
        </h2>
        <div className="relative w-full md:max-w-xs">
          <label htmlFor="user-search" className="sr-only">
            Search users by name or email
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="user-search"
            type="search"
            placeholder="Search name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 md:text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Registered users</caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">Full name</th>
              <th scope="col" className="py-3 pr-4 font-medium">Email</th>
              <th scope="col" className="py-3 pr-4 font-medium">Signed up</th>
              <th scope="col" className="py-3 font-medium">KYC status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-4 font-medium text-forest">{u.fullName || 'Not provided'}</td>
                <td className="py-3 pr-4 text-foreground">{u.email}</td>
                <td className="py-3 pr-4 text-muted-foreground">{dateFormat.format(new Date(u.createdAt))}</td>
                <td className="py-3">
                  <KycBadge status={u.kycStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">No users match your search.</p>
        ) : null}
      </div>
    </section>
  )
}
