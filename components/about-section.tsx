import { Card, CardContent } from "@/components/ui/card"
import { Microscope, Factory, Globe, Users } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Microscope,
      title: "Advanced Research",
      description: "State-of-the-art R&D facilities developing innovative pharmaceutical formulations",
    },
    {
      icon: Factory,
      title: "Modern Manufacturing",
      description: "WHO-GMP certified manufacturing facilities with cutting-edge technology",
    },
    {
      icon: Globe,
      title: "Global Standards",
      description: "International quality standards and regulatory compliance across markets",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced pharmaceutical professionals dedicated to excellence",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-[var(--font-playfair)]">
            About Roche Chem India
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            With over 25 years of excellence in pharmaceutical manufacturing, we are committed to delivering superior
            quality ointments and lotions that meet the highest international standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground font-[var(--font-playfair)]">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Company Stats */}
        <div className="bg-card rounded-2xl p-8 lg:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary font-[var(--font-playfair)]">500+</div>
              <div className="text-muted-foreground mt-2">Trusted Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary font-[var(--font-playfair)]">50+</div>
              <div className="text-muted-foreground mt-2">Product Formulations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary font-[var(--font-playfair)]">25+</div>
              <div className="text-muted-foreground mt-2">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
