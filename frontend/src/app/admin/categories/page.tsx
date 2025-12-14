"use client"
import { useEffect, useState } from 'react'
import { API_BASE_URL } from '@/lib/config'

type Category = { id: string; label: string }

export default function AdminCategories() {
  const [cats, setCats] = useState<Category[]>([])
  const [form, setForm] = useState<Category>({ id: '', label: '' })
  const [editingId, setEditingId] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/categories`, { cache: 'no-store', credentials: 'include' })
    setCats(await res.json())
  }
  useEffect(() => { load() }, [])

  const reset = () => { setForm({ id: '', label: '' }); setEditingId('') }
  const save = async () => {
    setErr(''); setMsg('')
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `${API_BASE_URL}/categories/${editingId}` : `${API_BASE_URL}/categories`
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(form) })
    if (!res.ok) { setErr('Save failed'); return }
    setMsg(editingId ? 'Category updated' : 'Category created')
    reset()
    await load()
  }

  const del = async (id: string) => {
    if (!confirm('Delete category?')) return
    const res = await fetch(`${API_BASE_URL}/categories/${id}`, { method: 'DELETE', credentials: 'include' })
    if (!res.ok) { setErr('Delete failed'); return }
    if (editingId === id) reset()
    setMsg('Category deleted')
    await load()
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manage Categories</h1>
        <p className="text-gray-600">Control product groupings shown to users</p>
      </div>
        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 mb-8 shadow">
          {err && <div className="text-red-600 text-sm mb-2">{err}</div>}
          {msg && <div className="text-green-700 text-sm mb-2">{msg}</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input placeholder="id (slug)" value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="label" value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
          </div>
          <div className="mt-3">
            <button onClick={save} className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl">{editingId ? 'Update' : 'Save'}</button>
            {editingId && <button onClick={reset} className="ml-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-xl hover:bg-gray-900 hover:text-white">Cancel</button>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cats.map(c => (
            <div key={c.id} className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div>
                <div className="font-semibold text-gray-900">{c.label}</div>
                <div className="text-xs text-gray-500">{c.id}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setForm(c); setEditingId(c.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-xl hover:bg-gray-900 hover:text-white">Edit</button>
                <button onClick={() => del(c.id)} className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}
