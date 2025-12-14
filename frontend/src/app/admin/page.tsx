"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { API_BASE_URL } from '@/lib/config'

export default function AdminEntry() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [authed, setAuthed] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, { credentials: 'include' })
        const data = await res.json()
        if (data.authenticated) {
          setAuthed(true)
        }
      } catch {}
    }
    check()
  }, [])

  useEffect(() => {
    if (authed) router.replace('/admin/dashboard')
  }, [authed, router])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      })
      if (!res.ok) throw new Error('Invalid credentials')
      router.replace('/admin/dashboard')
    } catch (e: any) {
      setError(e.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={onSubmit} className="bg-white p-8 rounded-2xl shadow-lg border-2 border-gray-100 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Admin Login</h1>
        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
        <label className="block mb-3">
          <span className="text-gray-700 text-sm">Email</span>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full border-2 rounded-xl px-3 py-2 focus:outline-none focus:border-gray-900" required />
        </label>
        <label className="block mb-6">
          <span className="text-gray-700 text-sm">Password</span>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full border-2 rounded-xl px-3 py-2 focus:outline-none focus:border-gray-900" required />
        </label>
        <button disabled={loading} className="w-full bg-gray-900 text-white rounded-xl py-3 font-semibold hover:bg-gray-800 disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}

