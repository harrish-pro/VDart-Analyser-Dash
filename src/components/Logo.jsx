import Image from "next/image"

export default function Logo() {

  return (

    <div className="flex items-center gap-3 mb-16">

      <Image
        src="/images/vdart-logo.png"
        alt="VDart Logo"
        width={42}
        height={42}
        className="object-contain"
      />

      <div>

        <h1 className="text-[34px] font-black text-slate-800 leading-none">

          VDart

        </h1>

        <p className="text-blue-600 text-sm font-semibold mt-1">

          Data Analyser

        </p>

      </div>

    </div>

  )

}