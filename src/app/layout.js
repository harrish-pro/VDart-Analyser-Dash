import "./globals.css"

export const metadata = {
  title: "VDart Data Analyser",
  description: "AI Powered Data Analytics Platform",

  icons: {
    icon: "/images/favicon.png",
  },
}

export default function RootLayout({ children }) {

  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>

  )

}