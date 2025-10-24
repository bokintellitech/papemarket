"use client"

import "./globals.css"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-b from-yellow-50 via-pink-50 to-sky-50 text-gray-800 font-sans overflow-x-hidden">
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-yellow-400 via-pink-400 to-sky-400 shadow-md text-gray-900">
          <div className="flex justify-between items-center px-5 py-3 max-w-7xl mx-auto">
            <Link href="/" className="font-extrabold text-xl tracking-wide drop-shadow-sm">
              🧾 Papemarket
            </Link>
            <div className="hidden md:flex gap-6 font-medium">
              <Link href="/" className="hover:text-white transition">Inicio</Link>
              <Link href="/stores" className="hover:text-white transition">Papelerías</Link>
              <Link href="/about" className="hover:text-white transition">Nosotros</Link>
            </div>
            <button
              className="md:hidden p-2 rounded-md bg-white/30 hover:bg-white/50 transition"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Sidebar Móvil */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-yellow-300 via-pink-300 to-sky-300 text-gray-900 shadow-2xl z-50 p-6 space-y-5"
            >
              <h2 className="text-2xl font-bold mb-4">Papemarket</h2>
              <ul className="space-y-4 font-semibold">
                <li><Link href="/" onClick={() => setSidebarOpen(false)}>Inicio</Link></li>
                <li><Link href="/stores" onClick={() => setSidebarOpen(false)}>Papelerías</Link></li>
                <li><Link href="/about" onClick={() => setSidebarOpen(false)}>Nosotros</Link></li>
              </ul>
              <button
                className="absolute top-4 right-4 bg-white/40 hover:bg-white/70 p-2 rounded-full"
                onClick={() => setSidebarOpen(false)}
              >
                <X size={20} />
              </button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Contenido */}
        <main className="max-w-7xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-pink-400 via-yellow-400 to-sky-400 text-center py-4 text-sm text-gray-800 font-medium">
          © {new Date().getFullYear()} Papemarket · Hecho con ✏️ y 💛
        </footer>
      </body>
    </html>
  )
}
