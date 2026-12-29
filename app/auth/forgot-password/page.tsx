'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AuthShell, Field, FormMessage, SubmitButton, authRedirectUrl } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: authRedirectUrl('/auth/update-password'),
    })
    const status = (error as { status?: number } | null)?.status
    if (status === 429) setError('Too many attempts. Please wait a moment and try again.')
    else setSent(true)
    setLoading(false)
  }

  return (
    <AuthShell
      title="Reset your password"
      description="Enter the email you signed up with and we will send you a reset link."
      footer={
        <Link href="/auth/login" className="font-semibold text-primary underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      }
    >
      {sent ? (
        <FormMessage tone="success">If an account exists for that email, a password reset link is on its way.</FormMessage>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          {error ? <FormMessage tone="error">{error}</FormMessage> : null}
          <SubmitButton loading={loading}>{loading ? 'Sending...' : 'Send reset link'}</SubmitButton>
        </form>
      )}
    </AuthShell>
  )
}
