"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Services() {
  const services = [
    {
      title: "Tratamientos de Pestañas",
      description: "Mirada que impacta: volumen y definición todo el día.",
      icon: "👁️",
      image: "/professional-eyelash-extensions-treatment.jpg",
      href: "/pestanas",
    },
    {
      title: "Tratamientos de Cejas",
      description: "Cejas perfectas: forma, estilo y naturalidad impecable",
      icon: "✨",
      image: "/eyebrow-shaping-and-microblading-treatment.jpg",
      href: "/cejas",
    },
    {
      title: "Tratamientos Faciales",
      description: "Piel radiante: limpieza, hidratación y rejuvenecimiento total.",
      icon: "🌸",
      image: "/relaxing-facial-treatment-in-spa.jpg",
      href: "/facial",
    },
    {
      title: "Tratamientos Corporales",
      description: "Cuerpo renovado: tonifica, relaja y despierta tu bienestar.",
      icon: "💆‍♀️",
      image: "/body-massage-and-spa-treatment.jpg",
      href: "/corporal",
    },
  ]

  return (
    <section id="servicios" className="py-16 md:py-24 bg-gradient-to-b from-white to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 animate-in fade-in-0 slide-in-from-top-8 duration-1000">
            Nuestros <span className="text-primary">Servicios de Belleza</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Descubre nuestra amplia gama de tratamientos especializados: extensiones de pestañas, microblading de cejas,
            faciales anti-edad y masajes corporales diseñados para realzar tu belleza natural
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 border-2 border-black hover:border-primary bg-card hover:scale-105 hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={`Servicio de ${service.title}`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-primary/20 transition-all duration-300"></div>
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      {service.icon}
                    </span>
                    <h3 className="text-xl font-serif font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>

                  <Link href={service.href}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent hover:scale-105 transition-all duration-300"
                    >
                      Ver servicios
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">¿Interesada en alguno de nuestros servicios?</p>
          <button
            onClick={() => {
              const message =
                "Hola, mi nombre es _____ y me gustaría consultar sobre sus servicios. Podrían proporcionarme información sobre precios y disponibilidad?"
              window.open(`https://wa.me/593959934664?text=${encodeURIComponent(message)}`, "_blank")
            }}
            className="bg-gradient-to-r from-primary to-secondary text-primary-foreground px-10 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-primary/40"
          >
            Consulta Precios y Disponibilidad
          </button>
        </div>
      </div>
    </section>
  )
}
