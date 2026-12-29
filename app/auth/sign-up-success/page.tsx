import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'

export default function SignUpSuccessPage() {
  return (
    <AuthShell
      title="Check your email"
      description="We sent you a verification link. Open it to confirm your email address, then sign in to your account."
    >
      <Link
        href="/auth/login"
        className="h-11 rounded-lg bg-primary px-5 text-center font-semibold leading-[2.75rem] text-primary-foreground hover:bg-primary/90"
      >
        Go to sign in
      </Link>
    </AuthShell>
  )
}
