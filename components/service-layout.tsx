import type { ReactNode } from "react"
import Header from "./header"
import Contact from "./contact"
import Footer from "./footer"

interface ServiceLayoutProps {
  children: ReactNode
}

export default function ServiceLayout({ children }: ServiceLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>{children}</main>
      <Contact />
      <Footer />
    </div>
  )
}
