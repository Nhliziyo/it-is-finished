"use client"
import { useEffect, useState } from 'react'
import { API_BASE_URL } from '@/lib/config'

type Scripture = { reference: string; book: string; chapter: number; verse: string; text: string; category: string }

export default function AdminScripture() {
  const [data, setData] = useState<Scripture[]>([])
  const [batch, setBatch] = useState('')
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [editingRef, setEditingRef] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Scripture>>({})

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/scripture`, { cache: 'no-store', credentials: 'include' })
    setData(await res.json())
  }
  useEffect(() => { load() }, [])

  const onBatchAdd = async () => {
    // Expect batch as JSON array
    const arr = JSON.parse(batch)
    await fetch(`${API_BASE_URL}/scripture/batch`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(arr)
    })
    setBatch('')
    await load()
  }

  const onBatchDelete = async () => {
    // Prefer selected checkboxes; fallback to textarea newline list
    let refs = Object.entries(selected).filter(([, v]) => v).map(([k]) => k)
    if (refs.length === 0) {
      refs = batch.split(/\n+/).map(s => s.trim()).filter(Boolean)
    }
    if (refs.length === 0) return
    if (!confirm(`Delete ${refs.length} scripture entr${refs.length === 1 ? 'y' : 'ies'}? This cannot be undone.`)) return
    await fetch(`${API_BASE_URL}/scripture/batch`, {
      method: 'DELETE', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify({ references: refs })
    })
    setBatch('')
    setSelected({})
    await load()
  }

  const toggle = (ref: string) => {
    setSelected(prev => ({ ...prev, [ref]: !prev[ref] }))
  }

  const onDeleteOne = async (ref: string) => {
    if (!confirm(`Delete ${ref}?`)) return
    await fetch(`${API_BASE_URL}/scripture/${encodeURIComponent(ref)}`, { method: 'DELETE', credentials: 'include' })
    await load()
  }

  const onStartEdit = (s: Scripture) => {
    setEditingRef(s.reference)
    setEditForm({ reference: s.reference, text: s.text, category: s.category })
  }

  const onSaveEdit = async () => {
    if (!editingRef) return
    await fetch(`${API_BASE_URL}/scripture/${encodeURIComponent(editingRef)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ text: editForm.text, category: editForm.category })
    })
    setEditingRef(null)
    setEditForm({})
    await load()
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manage Scripture</h1>
        <p className="text-gray-600">Batch add or remove verses</p>
      </div>
        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 mb-8 shadow">
          <h2 className="text-xl  text-gray-900 font-semibold mb-2">Batch Add / Delete</h2>
          <textarea value={batch} onChange={e => setBatch(e.target.value)} className="w-full border-2 border-gray-200 focus:border-gray-900 rounded-2xl px-3 py-3 min-h-[160px] text-gray-900 placeholder-gray-500" placeholder='Paste JSON array for add, or references (one per line) for delete' />
          <div className="mt-3 flex gap-3">
            <button onClick={onBatchAdd} className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl">Add Batch</button>
            <button onClick={onBatchDelete} className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white">Delete Batch</button>
          </div>
        </div>
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm text-gray-600">{Object.values(selected).filter(Boolean).length} selected</div>
          <button onClick={onBatchDelete} className="px-3 py-2 border-2 border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white">Delete Selected</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.map(s => (
            <div key={s.reference} className="bg-white border-2 border-gray-100 rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <input type="checkbox" checked={!!selected[s.reference]} onChange={() => toggle(s.reference)} className="mt-1 w-5 h-5 rounded-full border-2 border-gray-300 text-gray-900 focus:ring-gray-900" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{s.reference}</div>
                  {editingRef === s.reference ? (
                    <div className="mt-2 space-y-2">
                      <textarea value={editForm.text ?? ''} onChange={e => setEditForm(prev => ({ ...prev, text: e.target.value }))} className="w-full border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-sm" />
                      <input value={editForm.category ?? ''} onChange={e => setEditForm(prev => ({ ...prev, category: e.target.value }))} className="w-full border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-sm" placeholder="Category" />
                      <div className="flex gap-2">
                        <button onClick={onSaveEdit} className="px-3 py-1.5 bg-gray-900 text-white rounded-xl text-sm">Save</button>
                        <button onClick={() => { setEditingRef(null); setEditForm({}) }} className="px-3 py-1.5 border-2 border-gray-900 text-gray-900 rounded-xl text-sm">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="text-gray-700 text-sm mt-1">{s.text}</div>
                      <div className="text-gray-500 text-xs mt-2">{s.book} {s.chapter}:{s.verse} • {s.category}</div>
                      <div className="mt-3 flex gap-2">
                        <button onClick={() => onStartEdit(s)} className="px-3 py-1.5 border-2 border-gray-900 text-gray-900 rounded-xl text-sm hover:bg-gray-900 hover:text-white">Edit</button>
                        <button onClick={() => onDeleteOne(s.reference)} className="px-3 py-1.5 border-2 border-red-500 text-red-500 rounded-xl text-sm hover:bg-red-500 hover:text-white">Delete</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}
