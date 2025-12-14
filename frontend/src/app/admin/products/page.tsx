"use client"
import { useEffect, useState } from 'react'
import { API_BASE_URL } from '@/lib/config'

type Product = {
  id: number
  name: string
  description: string
  price: number
  imgUrl: string
  colourId: string
  colour: string
  "release-date": string
  type: string
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState<Partial<Product> & { productId?: number }>({})
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/products`, { cache: 'no-store', credentials: 'include' })
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => { load() }, [])

  const resetForm = () => {
    setForm({})
    setIsEditing(false)
  }

  const save = async () => {
    setLoading(true)
    setError('')
    setMessage('')
    try {
      if (!form.name || !form.price || !form.imgUrl || !form.colourId) throw new Error('Missing fields')
      const body = {
        id: form.productId ?? form.id,
        name: form.name,
        description: form.description,
        price: form.price,
        imgUrl: form.imgUrl,
        colourId: form.colourId,
        colour: form.colour,
        releaseDate: form['release-date'],
        category: form.type,
      }
      const url = isEditing && (form.productId ?? form.id) ? `${API_BASE_URL}/products/${form.productId ?? form.id}` : `${API_BASE_URL}/products`
      const method = isEditing ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body)
      })
      if (!res.ok) throw new Error('Save failed')
      resetForm()
      setMessage(isEditing ? 'Product updated' : 'Product created')
      await load()
    } catch (e: any) {
      setError(e.message || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  const onUpload = async (file: File | null) => {
    if (!file) return
    setUploading(true)
    setError('')
    setMessage('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const pid = form.productId ?? form.id ?? 'new'
      const res = await fetch(`${API_BASE_URL}/uploads/product-image?productId=${pid}`, {
        method: 'POST',
        credentials: 'include',
        body: fd,
      })
      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      setForm(prev => ({ ...prev, imgUrl: data.url }))
      setMessage('Image uploaded')
    } catch (e: any) {
      setError(e.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const del = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product? This action cannot be undone.')) return
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE', credentials: 'include' })
      if (!res.ok) throw new Error('Delete failed')
      if (isEditing && form.productId === id) resetForm()
      setMessage('Product deleted')
      await load()
    } catch (e: any) {
      setError(e.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Manage Products</h1>
        <p className="text-gray-600">Create new items or update existing ones</p>
      </div>

        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 mb-8 shadow">
          <h2 className="text-xl text-gray-900 font-semibold mb-4">Add / Update</h2>
          {error && <div className="text-red-600 text-sm mb-3">{error}</div>}
          {message && <div className="text-green-700 text-sm mb-3">{message}</div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Product ID (number)" value={form.productId ?? ''} onChange={e => setForm({ ...form, productId: Number(e.target.value) })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="Name" value={form.name ?? ''} onChange={e => setForm({ ...form, name: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="Price (e.g., 29.99)" type="number" step="0.01" value={form.price ?? ''} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <div className="flex gap-2">
              <input placeholder="Image URL (or upload below)" value={form.imgUrl ?? ''} onChange={e => setForm({ ...form, imgUrl: e.target.value })} className="flex-1 border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            </div>
            <div className="flex items-center gap-3">
              <input type="file" accept="image/*" onChange={e => onUpload(e.target.files?.[0] || null)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-800" />
              {uploading && <span className="text-sm text-gray-600">Uploading...</span>}
            </div>
            <input placeholder="Colour ID (slug, e.g., navy)" value={form.colourId ?? ''} onChange={e => setForm({ ...form, colourId: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="Colour Hex (e.g., #001f3f)" value={form.colour ?? ''} onChange={e => setForm({ ...form, colour: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="Release Date (YYYY-MM-DD)" value={form['release-date'] ?? ''} onChange={e => setForm({ ...form, ['release-date']: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
            <input placeholder="Category (hoodie|tshirt|other)" value={form.type ?? ''} onChange={e => setForm({ ...form, type: e.target.value })} className="border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
          </div>
          <textarea placeholder="Description" value={form.description ?? ''} onChange={e => setForm({ ...form, description: e.target.value })} className="mt-3 w-full border-2 border-gray-200 focus:border-gray-900 rounded-xl px-3 py-2 text-gray-900 placeholder-gray-500" />
          <div className="mt-4 flex gap-3">
            <button onClick={save} disabled={loading} className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold shadow">{loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}</button>
            {isEditing && (
              <button onClick={resetForm} type="button" className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-xl font-semibold hover:bg-gray-900 hover:text-white">Cancel</button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(p => (
            <div key={p.id} className="bg-white border-2 border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow transition">
              <div className="flex items-center gap-4">
                <img src={p.imgUrl} alt={p.name} className="w-20 h-20 object-cover rounded-xl border" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{p.name}</div>
                  <div className="text-sm text-gray-600">{p.type} • {p.colourId}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setForm({ productId: p.id, id: p.id, name: p.name, price: p.price, imgUrl: p.imgUrl, colourId: p.colourId, colour: p.colour, ['release-date']: p['release-date'], type: p.type, description: p.description }); setIsEditing(true); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-xl hover:bg-gray-900 hover:text-white">Edit</button>
                  <button onClick={() => del(p.id)} className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-xl hover:bg-red-500 hover:text-white">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}
