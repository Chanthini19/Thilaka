import localFont from "next/font/local"
import { Chat } from "../components/Chat"
import { profile } from "../data/profile"
import "./globals.css"

const montserrat = localFont({ src: "./montserrat.woff2", weight: "100 900" })
export const metadata = {
  title: profile.name + " | " + profile.headline,
  description: profile.about
}
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={montserrat.className}>
    <body>{children}<Chat name={profile.name}/></body>
  </html>
}
