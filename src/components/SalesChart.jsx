"use client"

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

const data = [
  { month: "Jan", sales: 400 },
  { month: "Feb", sales: 700 },
  { month: "Mar", sales: 500 },
  { month: "Apr", sales: 900 },
  { month: "May", sales: 1200 },
]

export default function SalesChart() {

  return (

    <div className="w-full h-[380px]">

      <h3 className="
      text-4xl
      font-black
      text-slate-700
      mb-8
      ">

        Sales Analytics

      </h3>

      <ResponsiveContainer width="100%" height="80%">

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#2563eb"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  )

}