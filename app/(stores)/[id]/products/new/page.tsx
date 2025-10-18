"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter, useParams } from "next/navigation"

export default function NewProduct() {
  const router = useRouter()
  const params = useParams()
  const storeId = params.id as string

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: null as File | null,
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    let imageUrl = null
    if (form.image) {
      const { data, error } = await supabase.storage
        .from("product-images")
        .upload(`${storeId}/${Date.now()}_${form.image.name}`, form.image)
      if (error) console.error(error)
      else imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/${data.path}`
    }

    const { error } = await supabase.from("Product").insert([
      { name: form.name, description: form.description, price: form.price, storeId, imageUrl },
    ])
    setLoading(false)
    if (error) alert(error.message)
    else router.push(`/stores/${storeId}/products`)
  }

  return (
    <div className="max-w-lg mx-auto mt-12 bg-white p-6 rounded-2xl shadow-lg">
      <h1 className="text-xl font-bold mb-4 text-yellow-600">Nuevo producto</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Nombre del producto"
          className="w-full border p-2 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <textarea
          placeholder="Descripción"
          className="w-full border p-2 rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          className="w-full border p-2 rounded"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setForm({ ...form, image: e.target.files?.[0] || null })}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold py-2 rounded-lg"
        >
          {loading ? "Guardando..." : "Guardar producto"}
        </button>
      </form>
    </div>
  )
}
