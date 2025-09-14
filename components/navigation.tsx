"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setIsMenuOpen(false)
  }

  const handleRequestQuote = () => {
    const contactElement = document.querySelector("#contact")
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50"
          : "bg-gradient-to-r from-white via-blue-50/30 to-red-50/30 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 gap-4">
          <div className="flex-shrink-0 min-w-0">
            <button
              onClick={scrollToTop}
              className="group flex items-center space-x-2 sm:space-x-3 hover:scale-105 transition-all duration-300 ease-out"
            >
              <div className="relative flex-shrink-0">
                <Image
                  src="/roche-chem-logo.png"
                  alt="Roche Chem India Private Limited Logo"
                  width={40}
                  height={40}
                  className="sm:w-[50px] sm:h-[50px] object-contain group-hover:drop-shadow-lg transition-all duration-300"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent font-[var(--font-playfair)] truncate">
                  Roche Chem
                </span>
                <span className="text-[10px] sm:text-xs text-gray-600 font-medium tracking-wide hidden sm:block">
                  PHARMACEUTICAL EXCELLENCE
                </span>
              </div>
            </button>
          </div>

          <div className="hidden lg:block flex-1 max-w-2xl">
            <div className="flex items-center justify-center space-x-1 xl:space-x-2">
              {[
                { label: "Home", action: scrollToTop },
                { label: "About Us", action: () => handleNavClick("#about") },
                { label: "Products", action: () => handleNavClick("#products") },
                { label: "Quality & Compliance", action: () => handleNavClick("#quality") },
                { label: "Contact", action: () => handleNavClick("#contact") },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="relative px-2 xl:px-4 py-2 text-sm xl:text-base text-gray-700 hover:text-red-600 transition-all duration-300 font-medium group whitespace-nowrap"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-blue-500 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-2 lg:space-x-4 xl:space-x-6 flex-shrink-0">
            <div className="hidden lg:flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-full">
              <Phone className="h-4 w-4 text-blue-600 flex-shrink-0" />
              <span className="font-medium whitespace-nowrap">+91-XXX-XXX-XXXX</span>
            </div>
            <div
              className="inline-flex items-center justify-center px-4 lg:px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer text-sm lg:text-base whitespace-nowrap group"
              style={{
                backgroundColor: "#dc2626",
                color: "#ffffff",
                border: "none",
                backgroundImage: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#b91c1c"
                e.currentTarget.style.boxShadow =
                  "0 20px 25px -5px rgba(220, 38, 38, 0.4), 0 10px 10px -5px rgba(220, 38, 38, 0.04)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#dc2626"
                e.currentTarget.style.boxShadow = ""
              }}
              onClick={handleRequestQuote}
            >
              Request Quote
            </div>
          </div>

          <div className="md:hidden flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-all duration-300"
            >
              <div className={`transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`}>
                {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </div>
            </Button>
          </div>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 bg-gradient-to-b from-white to-gray-50 rounded-b-2xl shadow-lg">
            {[
              { label: "Home", action: scrollToTop },
              { label: "About Us", action: () => handleNavClick("#about") },
              { label: "Products", action: () => handleNavClick("#products") },
              { label: "Quality & Compliance", action: () => handleNavClick("#quality") },
              { label: "Contact", action: () => handleNavClick("#contact") },
            ].map((item, index) => (
              <button
                key={index}
                onClick={item.action}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-3">
              <div
                className="w-full inline-flex items-center justify-center py-3 rounded-full font-semibold shadow-lg cursor-pointer text-center transition-all duration-300 transform hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  border: "none",
                  backgroundImage: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#b91c1c"
                  e.currentTarget.style.boxShadow =
                    "0 20px 25px -5px rgba(220, 38, 38, 0.4), 0 10px 10px -5px rgba(220, 38, 38, 0.04)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#dc2626"
                  e.currentTarget.style.boxShadow = ""
                }}
                onClick={handleRequestQuote}
              >
                Request Quote
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
