import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Droplets, Pill, Shield, Zap } from "lucide-react"

export function ProductsSection() {
  const products = [
    {
      icon: Droplets,
      title: "Topical Ointments",
      description: "High-quality therapeutic ointments for various dermatological conditions",
      features: ["Anti-inflammatory", "Antimicrobial", "Wound healing", "Pain relief"],
      image: "/pharmaceutical-ointment-tubes-and-medical-cream-co.jpg",
    },
    {
      icon: Pill,
      title: "Medicated Lotions",
      description: "Advanced formulations for skin care and therapeutic applications",
      features: ["Moisturizing", "Anti-aging", "Acne treatment", "Sensitive skin"],
      image: "/medical-lotion-bottles-and-skincare-pharmaceutical.jpg",
    },
    {
      icon: Shield,
      title: "Specialized Formulations",
      description: "Custom pharmaceutical preparations for specific therapeutic needs",
      features: ["Custom compounds", "Pediatric formulas", "Geriatric care", "Veterinary use"],
      image: "/specialized-pharmaceutical-formulations-and-custom.jpg",
    },
  ]

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-[var(--font-playfair)]">
            Our Product Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive range of pharmaceutical ointments and lotions manufactured under strict quality control and
            regulatory compliance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow bg-white border-gray-200">
              <div className="aspect-video overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <product.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="font-[var(--font-playfair)]">{product.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quality Assurance Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 lg:p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="h-8 w-8" />
            <h3 className="text-2xl font-bold font-[var(--font-playfair)]">Quality Guaranteed</h3>
          </div>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            All our products undergo rigorous testing and quality control processes to ensure safety, efficacy, and
            compliance with international pharmaceutical standards.
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-50">
            View Quality Certifications
          </Button>
        </div>
      </div>
    </section>
  )
}
