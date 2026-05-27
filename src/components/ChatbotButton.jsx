"use client"

import { Bot } from "lucide-react"

import { motion } from "framer-motion"

export default function ChatbotButton() {

  return (

    <motion.button
      whileHover={{
        scale: 1.1,
        rotate: 5,
      }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 w-20 h-20 rounded-full bg-blue-600 text-white shadow-2xl flex items-center justify-center"
    >

      <Bot size={34} />

    </motion.button>

  )

}