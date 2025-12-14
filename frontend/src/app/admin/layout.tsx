"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { API_BASE_URL } from '@/lib/config'
import { LogOut, LayoutGrid, BookOpen, Package, PaintBucket, Tag } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const isLogin = pathname === '/admin'

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/me`, { credentials: 'include' })
        const data = await res.json()
        setAuthed(!!data.authenticated)
      } catch {
        setAuthed(false)
      } finally {
        setChecking(false)
      }
    }
    check()
  }, [pathname])

  // Redirect outside of render to avoid setState during render warnings
  useEffect(() => {
    if (!checking && !authed && !isLogin) {
      router.replace('/admin')
    }
  }, [checking, authed, isLogin, router])

  const logout = async () => {
    await fetch(`${API_BASE_URL}/auth/logout`, { method: 'POST', credentials: 'include' })
    router.replace('/admin')
  }

  // Let the login page render without gate
  if (isLogin) {
    return <>{children}</>
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900" />
      </div>
    )
  }

  if (!authed) {
    // While redirecting, render nothing (or a small loader)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-gray-900" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex md:w-64 h-screen sticky top-0 bg-white/80 backdrop-blur border-r border-gray-200 flex-col">
          <div className="px-6 py-5 border-b border-gray-200">
            <div className="text-xl font-extrabold tracking-tight text-gray-900">Admin Panel</div>
            <div className="text-xs text-gray-500">Manage content & catalog</div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            <NavItem href="/admin/dashboard" icon={<LayoutGrid className="w-4 h-4" />}>Dashboard</NavItem>
            <NavItem href="/admin/products" icon={<Package className="w-4 h-4" />}>Products</NavItem>
            <NavItem href="/admin/scripture" icon={<BookOpen className="w-4 h-4" />}>Scripture</NavItem>
            <NavItem href="/admin/colors" icon={<PaintBucket className="w-4 h-4" />}>Colors</NavItem>
            <NavItem href="/admin/categories" icon={<Tag className="w-4 h-4" />}>Categories</NavItem>
          </nav>
          <div className="p-4 border-t border-gray-200">
            <button onClick={logout} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-xl font-semibold hover:bg-gray-900 hover:text-white">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          {/* Top bar for mobile */}
          <div className="md:hidden sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="font-bold text-gray-900">Admin</div>
              <button onClick={logout} className="text-sm px-3 py-1.5 border rounded-lg">Logout</button>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

function NavItem({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link href={href} className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${active ? 'bg-gray-900 text-white shadow' : 'text-gray-700 hover:bg-gray-100'}`}>
      {icon}
      <span className="font-medium">{children}</span>
    </Link>
  )
}
