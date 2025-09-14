import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Award, FileCheck, Users } from "lucide-react"

export function QualitySection() {
  const certifications = [
    {
      title: "WHO-GMP Certified",
      description: "World Health Organization Good Manufacturing Practices compliance",
      status: "Certified",
    },
    {
      title: "ISO 9001:2015",
      description: "International quality management system standards",
      status: "Certified",
    },
    {
      title: "FDA Guidelines",
      description: "Adherence to Food and Drug Administration regulations",
      status: "Compliant",
    },
    {
      title: "CDSCO Approved",
      description: "Central Drugs Standard Control Organization approval",
      status: "Approved",
    },
  ]

  const qualityFeatures = [
    {
      icon: CheckCircle,
      title: "Rigorous Testing",
      description: "Multi-stage quality control testing at every production phase",
    },
    {
      icon: Award,
      title: "International Standards",
      description: "Compliance with global pharmaceutical manufacturing standards",
    },
    {
      icon: FileCheck,
      title: "Documentation",
      description: "Comprehensive batch records and quality documentation",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Qualified quality assurance professionals overseeing all processes",
    },
  ]

  return (
    <section id="quality" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-[var(--font-playfair)]">
            Quality & Compliance
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our unwavering commitment to quality ensures that every product meets the highest international standards
            for safety, efficacy, and regulatory compliance.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground font-[var(--font-playfair)] mb-2">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{cert.description}</p>
                  <Badge className="bg-accent text-accent-foreground">{cert.status}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quality Features */}
        <div className="bg-card rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-center text-foreground font-[var(--font-playfair)] mb-12">
            Our Quality Assurance Process
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityFeatures.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground font-[var(--font-playfair)]">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Promise */}
        <div className="text-center mt-16 space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <CheckCircle className="h-5 w-5" />
            <span className="font-semibold">Quality Promise</span>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We guarantee that every product leaving our facility meets or exceeds international pharmaceutical
            standards, ensuring the safety and efficacy our partners expect.
          </p>
        </div>
      </div>
    </section>
  )
}
