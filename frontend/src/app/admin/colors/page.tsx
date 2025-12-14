"use client"
import { useEffect, useState } from 'react'
import { API_BASE_URL } from '@/lib/config'

type Color = { id: string; label: string; hex: string }

export default function AdminColors() {
  const [colors, setColors] = useState<Color[]>([])
  const [form, setForm] = useState<Color>({ id: '', label: '', hex: '' })
  const [editingId, setEditingId] = useState<string>('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/colors`, { cache: 'no-store', credentials: 'include' })
    setColors(await res.json())
  }
  useEffect(() => { load() }, [])

  const reset = () => { setForm({ id: '', label: '', hex: '' }); setEditingId('') }

  const save = async () => {
    setErr(''); setMsg('')
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `${API_BASE_URL}/colors/${editingId}` : `${API_BASE_URL}/colors`
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(form) })
    if (!res.ok) { setErr('Save failed'); return }
    setMsg(editingId ? 'Color updated' : 'Color created')
    reset()
    await load()
  }

  const del = async (id: string) => {
    if (!confirm('Delete color?')) return
    const res = await fetch(`${API_BASE_URL}/colors/${id}`, { method: 'DELETE', credentials: 'include' })
    if (!res.ok) { setErr('Delete failed'); return }
    if (editingId === id) reset()
    setMsg('Color deleted')
    await load()
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manage Colors</h1>
        <p className="text-gray-600">Create or remove available color filters</p>
      </div>
        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 mb-8 shadow">
          {err && <div className="text-red-600 text-sm mb-2">{err}</div>}
          {msg && <div className="text-green-700 text-sm mb-2">{msg}</div>}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input placeholder="id (slug)" value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="label" value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="#hex" value={form.hex} onChange={e => setForm({ ...form, hex: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
          </div>
          <div className="mt-3">
            <button onClick={save} className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl">{editingId ? 'Update' : 'Save'}</button>
            {editingId && <button onClick={reset} className="ml-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-xl hover:bg-gray-900 hover:text-white">Cancel</button>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {colors.map(c => (
            <div key={c.id} className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border" style={{ backgroundColor: c.hex }} />
                <div>
                  <div className="font-semibold text-gray-900">{c.label}</div>
                  <div className="text-xs text-gray-500">{c.id} • {c.hex}</div>
                </div>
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
