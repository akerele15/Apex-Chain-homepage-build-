'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AuthShell, Field, FormMessage, SubmitButton } from '@/components/auth/auth-shell'
import { createClient } from '@/lib/supabase/client'

export default function UpdatePasswordPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    if (password !== confirm) return setError('Passwords do not match.')
    setLoading(true)
    const { error } = await createClient().auth.updateUser({ password })
    if (error) {
      const code = (error as { code?: string }).code
      setError(
        code === 'weak_password'
          ? 'Please choose a stronger password.'
          : code === 'same_password'
            ? 'Please choose a password you have not used before.'
            : 'Your reset link may have expired. Request a new one and try again.',
      )
      setLoading(false)
      return
    }
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <AuthShell title="Choose a new password" description="Enter a new password for your account.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field
          id="password"
          label="New password"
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
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        {error ? <FormMessage tone="error">{error}</FormMessage> : null}
        <SubmitButton loading={loading}>{loading ? 'Saving...' : 'Update password'}</SubmitButton>
      </form>
    </AuthShell>
  )
}
