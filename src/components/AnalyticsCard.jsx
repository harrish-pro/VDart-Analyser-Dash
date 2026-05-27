"use client"

import { motion } from "framer-motion"

export default function AnalyticsCard({
  title,
  value,
  growth,
}) {

  return (

    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="
      bg-white
      border
      border-slate-200
      p-7
      rounded-3xl
      shadow-[0_10px_40px_rgba(0,0,0,0.08)]
      hover:shadow-[0_15px_50px_rgba(37,99,235,0.18)]
      hover:border-blue-200
      "
    >

      <p className="
      text-slate-500
      text-lg
      font-medium
      ">

        {title}

      </p>

      <h3 className="
      text-6xl
      font-black
      mt-5
      text-slate-800
      ">

        {value}

      </h3>

      <div className="
      mt-6
      inline-block
      px-5
      py-3
      rounded-2xl
      bg-green-100
      text-green-700
      font-semibold
      ">

        {growth}

      </div>

    </motion.div>

  )

}