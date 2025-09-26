"use client"

import { useState } from "react"
import { Menu, X, Instagram, MessageCircle, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const pathname = usePathname()

  const isServicePage = ["/pestanas", "/cejas", "/facial", "/corporal"].includes(pathname)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    } else {
      window.location.href = `/#${sectionId}`
    }
  }

  const scrollToTop = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      window.location.href = "/"
    }
    setIsMenuOpen(false)
  }

  let hoverTimeout: NodeJS.Timeout

  const handleServicesMouseEnter = () => {
    clearTimeout(hoverTimeout)
    setIsServicesOpen(true)
  }

  const handleServicesMouseLeave = () => {
    hoverTimeout = setTimeout(() => {
      setIsServicesOpen(false)
    }, 300) // 300ms delay before closing
  }

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl md:text-3xl font-serif font-bold text-primary hover:text-primary/90 transition-all duration-300 hover:scale-105"
            >
              Musa Rosa
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={scrollToTop}
              className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
            >
              Inicio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>

            <div className="relative group">
              <button
                className="flex items-center text-foreground hover:text-primary transition-all duration-300 hover:scale-105"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                Servicios
                <ChevronDown size={16} className="ml-1 transition-transform duration-300 group-hover:rotate-180" />
              </button>

              {isServicesOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg py-2 z-50 animate-in fade-in-0 zoom-in-95 duration-200"
                  onMouseEnter={handleServicesMouseEnter}
                  onMouseLeave={handleServicesMouseLeave}
                >
                  <Link
                    href="/pestanas"
                    className="block px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-all duration-200 hover:translate-x-1"
                  >
                    🧚‍♀️ Pestañas
                  </Link>
                  <Link
                    href="/cejas"
                    className="block px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-all duration-200 hover:translate-x-1"
                  >
                    🧚‍♀️ Cejas
                  </Link>
                  <Link
                    href="/facial"
                    className="block px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-all duration-200 hover:translate-x-1"
                  >
                    🧚‍♀️ Facial
                  </Link>
                  <Link
                    href="/corporal"
                    className="block px-4 py-2 text-foreground hover:text-primary hover:bg-muted transition-all duration-200 hover:translate-x-1"
                  >
                    🧚‍♀️ Corporal
                  </Link>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection("nuestro-trabajo")}
              className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
            >
              Nuestro Trabajo
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>

            {pathname === "/" && (
              <>
                <button
                  onClick={() => scrollToSection("mision")}
                  className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  Misión
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button
                  onClick={() => scrollToSection("vision")}
                  className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  Visión
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
              </>
            )}

            <button
              onClick={() => scrollToSection("contacto")}
              className="text-foreground hover:text-primary transition-all duration-300 hover:scale-105 relative group"
            >
              Contacto
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://www.instagram.com/musa_rosa_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-pink-500 transition-all duration-300 hover:scale-110 hover:rotate-12"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.tiktok.com/@musa_rosa_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-black transition-all duration-300 hover:scale-110 hover:rotate-12"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a
              href="https://wa.me/593959934664"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-green-500 transition-all duration-300 hover:scale-110 hover:rotate-12"
            >
              <MessageCircle size={20} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover:scale-110 transition-transform duration-200"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col space-y-4">
              <button
                onClick={scrollToTop}
                className="text-left text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
              >
                Inicio
              </button>

              <div className="space-y-2">
                <span className="text-left text-foreground font-semibold">Servicios:</span>
                <div className="pl-4 space-y-2">
                  <Link
                    href="/pestanas"
                    className="block text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🧚‍♀️ Pestañas
                  </Link>
                  <Link
                    href="/cejas"
                    className="block text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🧚‍♀️ Cejas
                  </Link>
                  <Link
                    href="/facial"
                    className="block text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🧚‍♀️ Facial
                  </Link>
                  <Link
                    href="/corporal"
                    className="block text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🧚‍♀️ Corporal
                  </Link>
                </div>
              </div>

              <button
                onClick={() => scrollToSection("nuestro-trabajo")}
                className="text-left text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
              >
                Nuestro Trabajo
              </button>

              {pathname === "/" && (
                <>
                  <button
                    onClick={() => scrollToSection("mision")}
                    className="text-left text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                  >
                    Misión
                  </button>
                  <button
                    onClick={() => scrollToSection("vision")}
                    className="text-left text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
                  >
                    Visión
                  </button>
                </>
              )}

              <button
                onClick={() => scrollToSection("contacto")}
                className="text-left text-foreground hover:text-primary transition-all duration-200 hover:translate-x-2"
              >
                Contacto
              </button>

              {/* Mobile Social Media */}
              <div className="flex items-center space-x-4 pt-4">
                <a
                  href="https://www.instagram.com/musa_rosa_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-pink-500 transition-all duration-300 hover:scale-110"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://www.tiktok.com/@musa_rosa_salon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-black transition-all duration-300 hover:scale-110"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/593959934664"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-green-500 transition-all duration-300 hover:scale-110"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
