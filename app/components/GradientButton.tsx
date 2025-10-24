"use client"
import React from "react"
import { motion } from "framer-motion"

export default function GradientButton({ children, onClick, className = "" }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-4 py-2 rounded-lg font-semibold shadow-md bg-gradient-to-r from-pink-400 via-yellow-400 to-sky-400 text-white ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}
