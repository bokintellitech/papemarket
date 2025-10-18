"use client"
import { motion } from "framer-motion"
import React from "react"

export default function AnimCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`rounded-2xl bg-white p-4 shadow-md ${className}`}
    >
      {children}
    </motion.div>
  )
}
