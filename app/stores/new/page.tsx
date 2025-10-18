"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"
import { useRouter } from "next/navigation"

export default function NewStore() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", description: "", address: "", phoneWhatsapp: "" })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return router.push("/login")

    const { error } = await supabase.from("Store").insert([{ ...form, ownerId: user.id }])
    setLoading(false)
    if (error) alert(error.message)
    else router.push("/stores")
  }

  return (
    <div className="max-w-lg mx-auto mt-12 bg-white p-6 rounded-2xl shadow-lg">
      <h1 className="text-xl font-bold mb-4 text-yellow-600">Registrar nueva papelería</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "description", "address", "phoneWhatsapp"].map((key) => (
          <input
            key={key}
            type="text"
            placeholder={key === "name" ? "Nombre de la papelería" : key}
            value={form[key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        ))}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold py-2 rounded-lg"
        >
          {loading ? "Guardando..." : "Guardar papelería"}
        </button>
      </form>
    </div>
  )
}
