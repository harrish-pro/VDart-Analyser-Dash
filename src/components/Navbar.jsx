"use client"

import { Bell, Search } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {

  return (

    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex justify-between items-center mb-14"
    >

      <div>

        <h2 className="
        text-6xl
        font-black
        text-slate-800
        ">

          VDart AI Dashboard

        </h2>

        <p className="
        text-slate-500
        text-xl
        mt-2
        ">

          AI Powered Data Analysis Platform

        </p>

      </div>

      <div className="flex items-center gap-5">

        {/* SEARCH */}

        <div className="
        flex
        items-center
        bg-white/90
        px-5
        py-4
        rounded-2xl
        shadow-lg
        border
        border-white
        w-[320px]
        ">

          <Search
            size={22}
            className="text-slate-400 mr-3"
          />

          <input
            type="text"
            placeholder="Search analytics..."
            className="
            bg-transparent
            outline-none
            text-slate-700
            w-full
            "
          />

        </div>

        {/* BELL */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          className="
          w-16
          h-16
          rounded-2xl
          bg-white
          shadow-lg
          flex
          items-center
          justify-center
          cursor-pointer
          "
        >

          <Bell size={24} className="text-slate-700" />

        </motion.div>

        {/* PROFILE */}

        <motion.div
          whileHover={{ scale: 1.08 }}
          className="
          w-16
          h-16
          rounded-2xl
          bg-gradient-to-r
          from-blue-500
          to-blue-700
          shadow-xl
          cursor-pointer
          "
        />

      </div>

    </motion.div>

  )

}