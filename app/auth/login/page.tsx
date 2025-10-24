"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"
import { createClientBrowser } from "@/lib/CreateClientBrowser"

export default function LoginForm() {
  const router = useRouter()
  const supabase = createClientBrowser()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      return
    }

    // Redirigir al dashboard o stores
    router.push("/stores")
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white rounded-2xl shadow-lg text-center">
      <h1 className="text-2xl font-bold mb-4 text-yellow-600">Inicia sesión</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-gray-300 rounded-lg p-2 font-color-black"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border border-gray-300 rounded-lg p-2 font-color-black"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-400 to-sky-400 text-white font-semibold py-2 rounded-lg shadow-md"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </form>
      <p className="text-sm text-gray-600 mt-4">
        ¿No tienes cuenta?{" "}
        <a href="./signup" className="text-yellow-500 hover:underline">
          Regístrate
        </a>
      </p>
    </div>
  )
}
