import { LogOut, ShieldCheck } from 'lucide-react'
import { signOut } from '@/app/auth/actions'
import { cn } from '@/lib/utils'

export type KycStatus = 'not_started' | 'pending' | 'verified' | 'rejected'

const KYC_LABELS: Record<KycStatus, { label: string; tone: string }> = {
  not_started: { label: 'Not started', tone: 'bg-muted text-muted-foreground' },
  pending: { label: 'Pending', tone: 'bg-sky/10 text-sky' },
  verified: { label: 'Verified', tone: 'bg-lime text-forest' },
  rejected: { label: 'Rejected', tone: 'bg-loss/10 text-loss' },
}

export function KycBadge({ status }: { status: KycStatus }) {
  const { label, tone } = KYC_LABELS[status] ?? KYC_LABELS.not_started
  return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', tone)}>{label}</span>
}

export function SignOutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-forest-foreground hover:text-lime"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Sign out
      </button>
    </form>
  )
}

export function ProfileCard({ fullName, email }: { fullName: string | null; email: string }) {
  return (
    <section aria-labelledby="profile-heading" className="flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-soft md:p-6">
      <h2 id="profile-heading" className="text-lg font-semibold text-forest">
        Your account
      </h2>
      <dl className="flex flex-col gap-3 text-sm">
        <div className="flex flex-col gap-0.5">
          <dt className="text-muted-foreground">Full name</dt>
          <dd className="font-medium text-forest">{fullName || 'Not provided'}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="text-muted-foreground">Email</dt>
          <dd className="break-all font-medium text-forest">{email}</dd>
        </div>
      </dl>
    </section>
  )
}

export function KycPanel({ status }: { status: KycStatus }) {
  return (
    <section aria-labelledby="kyc-heading" className="flex flex-col gap-4 rounded-2xl bg-card p-5 shadow-soft md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="kyc-heading" className="text-lg font-semibold text-forest">
          Identity verification
        </h2>
        <KycBadge status={status} />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Verification will be handled by a licensed identity provider. We do not collect ID documents on this site.
      </p>
      <button
        type="button"
        disabled
        aria-describedby="kyc-note"
        className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShieldCheck className="size-4" aria-hidden="true" />
        Start verification
      </button>
      <p id="kyc-note" className="text-sm text-muted-foreground">
        Identity verification coming soon
      </p>
    </section>
  )
}
