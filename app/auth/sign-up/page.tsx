'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AuthShell, Field, FormMessage, SubmitButton, authRedirectUrl } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

function signUpErrorMessage(error: unknown) {
  const { code, status } = (error ?? {}) as { code?: string; status?: number }
  if (code === 'weak_password') return 'Please choose a stronger password (at least 8 characters).'
  if (code === 'email_address_invalid') return 'Please enter a valid email address.'
  if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit' || status === 429)
    return 'Too many attempts. Please wait a moment and try again.'
  return 'We could not create your account. Please try again.'
}

export default function SignUpPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const name = fullName.trim()
    if (name.length < 2 || name.length > 120) return setError('Please enter your full name.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    if (password !== confirm) return setError('Passwords do not match.')

    setLoading(true)
    const { error } = await createClient().auth.signUp({
      email,
      password,
      options: { emailRedirectTo: authRedirectUrl(), data: { full_name: name } },
    })
    if (error) {
      setError(signUpErrorMessage(error))
      setLoading(false)
      return
    }
    router.push('/auth/sign-up-success')
  }

  return (
    <AuthShell
      title="Open an account"
      description="Create your Apex Chain account. We will email you a link to verify your address."
      footer={
        <>
          {'Already have an account? '}
          <Link href="/auth/login" className="font-semibold text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field id="full-name" label="Full name" autoComplete="name" required maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          hint="At least 8 characters."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Field
          id="confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        {error ? <FormMessage tone="error">{error}</FormMessage> : null}
        <SubmitButton loading={loading}>{loading ? 'Creating account...' : 'Create account'}</SubmitButton>
      </form>
    </AuthShell>
  )
}
