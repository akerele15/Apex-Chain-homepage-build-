import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'

export default function AuthErrorPage() {
  return (
    <AuthShell
      title="That link did not work"
      description="The verification or reset link is invalid or has expired. Please try again."
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/auth/login"
          className="flex-1 rounded-lg bg-primary px-5 py-2.5 text-center font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Sign in
        </Link>
        <Link
          href="/auth/forgot-password"
          className="flex-1 rounded-lg border border-border px-5 py-2.5 text-center font-semibold text-forest hover:bg-secondary"
        >
          Reset password
        </Link>
      </div>
    </AuthShell>
  )
}
