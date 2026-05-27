import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import AnalyticsCard from "../components/AnalyticsCard"
import ChatbotButton from "../components/ChatbotButton"
import SalesChart from "../components/SalesChart"

export default function Home() {

  return (

    <div className="
    flex
    min-h-screen
    bg-gradient-to-br
    from-[#eef2ff]
    via-[#f8fafc]
    to-[#dbeafe]
    ">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN AREA */}

      <main className="
      flex-1
      p-12
      overflow-hidden
      ">

        {/* NAVBAR */}

        <Navbar />

        {/* HERO */}

        <section className="mb-12">

          <h1 className="
          text-6xl
          font-black
          text-slate-800
          leading-tight
          ">

            Welcome back,
            <br />
            Team VDart 👋

          </h1>

          <p className="
          text-slate-500
          text-xl
          mt-5
          max-w-3xl
          leading-relaxed
          ">

            Monitor datasets, generate AI-powered analytics,
            visualize insights and manage enterprise-level
            business intelligence in one platform.

          </p>

        </section>

        {/* CARDS */}

        <section className="
        grid
        grid-cols-4
        gap-7
        mb-12
        ">

          <AnalyticsCard
            title="Total Datasets"
            value="120"
            growth="+12.4% this month"
          />

          <AnalyticsCard
            title="AI Reports"
            value="85"
            growth="+8.7% this month"
          />

          <AnalyticsCard
            title="Predictions"
            value="245"
            growth="+18.3% this month"
          />

          <AnalyticsCard
            title="Accuracy"
            value="98%"
            growth="+2.1% improvement"
          />

        </section>

        {/* CHART SECTION */}

        <section className="
        grid
        grid-cols-2
        gap-7
        mb-12
        ">

          {/* SALES CHART */}

          <div className="
          bg-white
          rounded-3xl
          p-7
          border
          border-slate-200
          shadow-[0_10px_40px_rgba(0,0,0,0.08)]
          ">

            <SalesChart />

          </div>

          {/* AI PERFORMANCE */}

          <div className="
          bg-white
          rounded-3xl
          p-7
          border
          border-slate-200
          shadow-[0_10px_40px_rgba(0,0,0,0.08)]
          ">

            <div className="flex justify-between items-center mb-8">

              <h3 className="
              text-4xl
              font-black
              text-slate-800
              ">

                AI Performance

              </h3>

              <div className="
              px-4
              py-2
              rounded-xl
              bg-blue-100
              text-blue-700
              font-semibold
              ">

                Live

              </div>

            </div>

            <div className="
            w-full
            h-[320px]
            rounded-3xl
            bg-gradient-to-br
            from-slate-50
            to-blue-50
            border
            border-slate-100
            flex
            items-center
            justify-center
            ">

              <div className="text-center">

                <h4 className="
                text-2xl
                font-bold
                text-slate-700
                mb-3
                ">

                  AI Metrics Visualization

                </h4>

                <p className="
                text-slate-400
                text-lg
                ">

                  Real-time AI performance analytics

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* RECENT ACTIVITIES */}

        <section className="
        bg-white
        rounded-3xl
        p-8
        border
        border-slate-200
        shadow-[0_10px_40px_rgba(0,0,0,0.08)]
        ">

          <div className="
          flex
          justify-between
          items-center
          mb-10
          ">

            <div>

              <h2 className="
              text-4xl
              font-black
              text-slate-800
              ">

                Recent Activities

              </h2>

              <p className="
              text-slate-500
              mt-2
              text-lg
              ">

                Latest analytics activities and AI reports

              </p>

            </div>

            <button className="
            bg-gradient-to-r
            from-blue-500
            to-blue-700
            text-white
            px-7
            py-3
            rounded-2xl
            shadow-xl
            hover:scale-105
            transition-all
            duration-300
            ">

              View All

            </button>

          </div>

          <table className="w-full">

            <thead>

              <tr className="
              text-left
              text-slate-500
              border-b
              border-slate-200
              ">

                <th className="pb-5 text-lg">
                  Dataset
                </th>

                <th className="pb-5 text-lg">
                  Status
                </th>

                <th className="pb-5 text-lg">
                  Accuracy
                </th>

                <th className="pb-5 text-lg">
                  Date
                </th>

              </tr>

            </thead>

            <tbody>

              <tr className="
              border-b
              border-slate-100
              hover:bg-slate-50
              transition-all
              ">

                <td className="
                py-6
                text-slate-700
                text-lg
                font-medium
                ">

                  Sales_Report.csv

                </td>

                <td>

                  <span className="
                  px-4
                  py-2
                  rounded-xl
                  bg-green-100
                  text-green-700
                  font-semibold
                  ">

                    Completed

                  </span>

                </td>

                <td className="font-semibold text-slate-700">

                  98%

                </td>

                <td className="text-slate-500">

                  May 27, 2026

                </td>

              </tr>

              <tr className="
              hover:bg-slate-50
              transition-all
              ">

                <td className="
                py-6
                text-slate-700
                text-lg
                font-medium
                ">

                  Employee_Data.xlsx

                </td>

                <td>

                  <span className="
                  px-4
                  py-2
                  rounded-xl
                  bg-yellow-100
                  text-yellow-700
                  font-semibold
                  ">

                    Processing

                  </span>

                </td>

                <td className="font-semibold text-slate-700">

                  89%

                </td>

                <td className="text-slate-500">

                  May 27, 2026

                </td>

              </tr>

            </tbody>

          </table>

        </section>

      </main>

      {/* CHATBOT */}

      <ChatbotButton />

    </div>

  )

}