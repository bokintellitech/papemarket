"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import AnimCard from "@/app/components/AnimCard"


export default function StoreCard({ store }: { store: any }) {
  const handleWhatsapp = () => {
    const msg = encodeURIComponent(`¡Hola ${store.name}! Vi tu perfil en Papemarket y me gustaría realizar un pedido.`)
    window.open(`https://wa.me/${store.phoneWhatsapp}?text=${msg}`, "_blank")
  }

  return (
    <motion.div
      whileHover={{ scale: 1.04, rotate: 0.5 }}
      className="bg-white rounded-3xl p-5 shadow-xl border border-yellow-200 transition-all 
                 hover:shadow-2xl hover:border-pink-300 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-yellow-200 via-pink-200 to-sky-200 opacity-40 rounded-bl-full" />
      <h2 className="text-2xl font-extrabold text-yellow-600 mb-1">{store.name}</h2>
      <p className="text-sm text-gray-700 mb-2">{store.description}</p>
      <p className="text-xs text-gray-500 mb-4">{store.address}</p>
      <button
        onClick={handleWhatsapp}
        className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg"
      >
        <MessageCircle size={16} /> WhatsApp
      </button>
    </motion.div>
  )
}
