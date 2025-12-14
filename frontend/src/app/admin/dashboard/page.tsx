"use client"
import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
        <p className="text-gray-400">Quick links to manage your site</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/products" className="block p-6 bg-white border-2 border-gray-100 rounded-2xl shadow hover:border-gray-900">
            <h2 className="text-xl text-gray-900 font-semibold">Products</h2>
            <p className="text-gray-400">Create, edit, and delete products</p>
          </Link>
          <Link href="/admin/scripture" className="block p-6 bg-white border-2 border-gray-100 rounded-2xl shadow hover:border-gray-900">
            <h2 className="text-xl  text-gray-900 font-semibold">Scripture</h2>
            <p className="text-gray-400">Batch add or remove verses</p>
          </Link>
          <Link href="/admin/colors" className="block p-6 bg-white border-2 border-gray-100 rounded-2xl shadow hover:border-gray-900">
            <h2 className="text-xl  text-gray-900 font-semibold">Colors</h2>
            <p className="text-gray-400">Manage color filters</p>
          </Link>
          <Link href="/admin/categories" className="block p-6 bg-white border-2 border-gray-100 rounded-2xl shadow hover:border-gray-900">
            <h2 className="text-xl  text-gray-900 font-semibold">Categories</h2>
            <p className="text-gray-400">Manage product categories</p>
          </Link>
      </div>
    </div>
  )
}
