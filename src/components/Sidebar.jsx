"use client"

import {
  LayoutDashboard,
  Upload,
  BarChart3,
  Bot,
  FileText,
  Settings,
  Plus,
  Database,
  ShieldCheck,
} from "lucide-react"

import Logo from "./Logo"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    title: "Upload Dataset",
    icon: Upload,
  },
  {
    title: "Analytics",
    icon: BarChart3,
  },
  {
    title: "AI Assistant",
    icon: Bot,
  },
  {
    title: "Reports",
    icon: FileText,
  },
  {
    title: "Settings",
    icon: Settings,
  },
]

export default function Sidebar() {

  return (

    <aside className="
    w-[300px]
    bg-white/70
    backdrop-blur-xl
    border-r
    border-white/40
    p-7
    flex
    flex-col
    justify-between
    shadow-[0_8px_32px_rgba(0,0,0,0.06)]
    ">

      {/* TOP */}

      <div>

        <Logo />

        {/* MENU */}

        <div className="space-y-3 mt-12">

          {menuItems.map((item, index) => {

            const Icon = item.icon

            return (

              <div
                key={index}
                className={`
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-2xl
                cursor-pointer
                transition-all
                duration-300
                group

                ${item.active
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                  : "hover:bg-blue-50 text-slate-600"
                }
                `}
              >

                <Icon size={24} />

                <span className="text-lg font-medium">

                  {item.title}

                </span>

              </div>

            )

          })}

        </div>

        {/* QUICK ACTIONS */}

        <div className="mt-14">

          <h3 className="
          text-slate-400
          text-sm
          font-bold
          uppercase
          tracking-wider
          mb-5
          ">

            Quick Actions

          </h3>

          <div className="space-y-4">

            <button className="
            w-full
            flex
            items-center
            gap-3
            bg-white
            hover:bg-blue-50
            border
            border-slate-200
            rounded-2xl
            px-5
            py-4
            transition-all
            ">

              <Plus
                className="text-blue-600"
                size={22}
              />

              <span className="font-semibold text-slate-700">

                New Analysis

              </span>

            </button>

            <button className="
            w-full
            flex
            items-center
            gap-3
            bg-white
            hover:bg-green-50
            border
            border-slate-200
            rounded-2xl
            px-5
            py-4
            transition-all
            ">

              <Database
                className="text-green-600"
                size={22}
              />

              <span className="font-semibold text-slate-700">

                Import Data

              </span>

            </button>

          </div>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="
      bg-gradient-to-r
      from-blue-50
      to-indigo-50
      rounded-3xl
      p-5
      border
      border-blue-100
      ">

        <div className="flex items-center gap-4">

          <div className="
          w-14
          h-14
          rounded-2xl
          bg-blue-500
          flex
          items-center
          justify-center
          shadow-lg
          ">

            <ShieldCheck
              className="text-white"
              size={28}
            />

          </div>

          <div>

            <h4 className="
            font-bold
            text-slate-800
            ">

              System Status

            </h4>

            <p className="
            text-green-600
            font-medium
            mt-1
            ">

              ● All Systems Online

            </p>

          </div>

        </div>

      </div>

    </aside>

  )

}