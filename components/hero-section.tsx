"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Award, Users, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const handleRequestQuote = () => {
    const contactElement = document.querySelector("#contact")
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleViewProducts = () => {
    const productsElement = document.querySelector("#products")
    if (productsElement) {
      productsElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-blue-50 gradient-animate"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-32 h-32 md:w-64 md:h-64 bg-gradient-to-r from-red-200/30 to-red-300/30 rounded-full blur-3xl float-animation"
          style={{
            left: `${20 + mousePosition.x * 0.02}%`,
            top: `${10 + mousePosition.y * 0.02}%`,
          }}
        ></div>
        <div
          className="absolute w-48 h-48 md:w-96 md:h-96 bg-gradient-to-r from-blue-200/20 to-blue-300/20 rounded-full blur-3xl float-animation"
          style={{
            right: `${10 + mousePosition.x * 0.015}%`,
            bottom: `${20 + mousePosition.y * 0.015}%`,
            animationDelay: "2s",
          }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8 relative z-10">
            <div className="space-y-4 lg:space-y-6">
              <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-medium pulse-glow">
                <Sparkles className="h-3 w-3 lg:h-4 lg:w-4" />
                Leading Pharmaceutical Excellence
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-6xl font-bold text-foreground font-sans text-balance leading-tight">
                Transforming Healthcare Through
                <span className="bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                  {" "}
                  Innovation
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty">
                Roche Chem India Private Limited specializes in manufacturing high-quality pharmaceutical ointments and
                lotions with unwavering commitment to safety, efficacy, and regulatory compliance.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:gap-6 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2 interactive-card bg-white/50 backdrop-blur-sm px-2 py-1.5 lg:px-3 lg:py-2 rounded-lg">
                <Shield className="h-4 w-4 lg:h-5 lg:w-5 text-red-600" />
                <span>FDA Compliant</span>
              </div>
              <div className="flex items-center gap-2 interactive-card bg-white/50 backdrop-blur-sm px-2 py-1.5 lg:px-3 lg:py-2 rounded-lg">
                <Award className="h-4 w-4 lg:h-5 lg:w-5 text-blue-600" />
                <span>ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 interactive-card bg-white/50 backdrop-blur-sm px-2 py-1.5 lg:px-3 lg:py-2 rounded-lg">
                <Users className="h-4 w-4 lg:h-5 lg:w-5 text-red-600" />
                <span className="hidden sm:inline">Trusted by 500+ Partners</span>
                <span className="sm:hidden">500+ Partners</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
              <div
                className="inline-flex items-center justify-center px-6 py-3 text-sm lg:text-base font-medium rounded-md cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-xl active:scale-95 group"
                style={{
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  border: "none",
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
                <ArrowRight className="ml-2 h-4 w-4 lg:h-5 lg:w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 bg-transparent text-sm lg:text-base hover:shadow-lg"
                onClick={handleViewProducts}
              >
                View Products
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative mt-8 lg:mt-0">
            <div className="aspect-[4/3] lg:aspect-[4/3] rounded-xl lg:rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-blue-200 interactive-card shadow-xl lg:shadow-2xl">
              <img
                src="/modern-pharmaceutical-laboratory-with-scientists-i.jpg"
                alt="Modern pharmaceutical laboratory with scientists developing ointments and lotions"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -left-3 lg:-bottom-6 lg:-left-6 bg-gradient-to-br from-white to-red-50 p-3 lg:p-6 rounded-lg lg:rounded-xl shadow-lg lg:shadow-xl border border-red-100 interactive-card">
              <div className="text-xl lg:text-3xl font-bold bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                25+
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground">Years Experience</div>
            </div>

            <div className="absolute -top-2 -right-2 lg:-top-4 lg:-right-4 bg-red-600 p-2 lg:p-4 rounded-full shadow-lg pulse-glow">
              <Shield className="h-4 w-4 lg:h-6 lg:w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
