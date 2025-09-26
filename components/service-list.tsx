"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

interface Tipo {
  name: string
  description: string
}

interface Service {
  name: string
  description: string
  duration?: string
  resultDuration?: string
  benefits?: string[]
  tipos?: Tipo[]
  image?: string
}

interface ServiceListProps {
  title: string
  services: Service[]
  categoryName: string
}

export default function ServiceList({ title, services, categoryName }: ServiceListProps) {
  const handleWhatsAppContact = (serviceName: string) => {
    const message = `Hola, mi nombre es _____ y estoy interesada en el servicio de ${serviceName}. Me gustaría más información sobre precios, disponibilidad y detalles del tratamiento.`
    window.open(`https://wa.me/593959934664?text=${encodeURIComponent(message)}`, "_blank")
  }

  const getGridCols = () => {
    if (services.length === 1) return "grid-cols-1 max-w-md"
    if (services.length === 2) return "grid-cols-1 md:grid-cols-2 max-w-4xl"
    if (services.length === 3) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl"
    if (services.length === 4) return "grid-cols-1 md:grid-cols-2 max-w-4xl"
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl"
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Servicios profesionales de {categoryName.toLowerCase()} en Machachi
          </p>
        </div>

        <div className={`grid ${getGridCols()} gap-8 mx-auto justify-items-center`}>
  {services.map((service, index) => (
    <Card
      key={index}
      className="border-2 border-black bg-card hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2 w-full max-w-sm group"
    >
      <CardContent className="p-6 flex flex-col justify-between flex-1">
        {service.image && (
          <div className="mb-4 rounded-lg overflow-hidden">
            <Image
              src={service.image || "/placeholder.svg"}
              alt={`Servicio de ${service.name} en Musa Rosa`}
              width={300}
              height={200}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        )}

        <h3 className="text-xl font-serif font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {service.name}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>

        {service.duration && (
          <div className="mb-2">
            <span className="text-sm font-semibold text-foreground">Duración del procedimiento: </span>
            <span className="text-sm text-muted-foreground">{service.duration}</span>
          </div>
        )}

        {service.resultDuration && (
          <div className="mb-3">
            <span className="text-sm font-semibold text-foreground">Duración del resultado: </span>
            <span className="text-sm text-muted-foreground">{service.resultDuration}</span>
          </div>
        )}

        {service.benefits && (
          <div className="mb-4">
            <span className="text-sm font-semibold text-foreground mb-2 block">Beneficios:</span>
            <ul className="text-sm text-muted-foreground space-y-1">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}

        {service.tipos && (
          <div className="mb-4">
            <span className="text-sm font-semibold text-foreground mb-2 block">Tipos de extensiones:</span>
            <ul className="text-sm text-muted-foreground space-y-2">
              {service.tipos.map((tipo, idx) => (
                <li key={idx}>
                  <span className="font-medium text-foreground">{tipo.name}:</span>{" "}
                  <span>{tipo.description}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-black hover:scale-105 hover:shadow-lg transition-all duration-300 mt-auto"
          onClick={() => handleWhatsAppContact(service.name)}
        >
          Consultar {service.name}
        </Button>
      </CardContent>
    </Card>
  ))}
</div>


        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            ¿Necesitas más información sobre nuestros servicios de {categoryName.toLowerCase()}?
          </p>
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground border-2 border-black hover:scale-105 hover:shadow-lg transition-all duration-300"
            onClick={() => {
              const message = `Hola, mi nombre es _____ y me gustaría consultar sobre sus servicios de ${categoryName}. Podrían proporcionarme información sobre precios y disponibilidad?`
              window.open(`https://wa.me/593959934664?text=${encodeURIComponent(message)}`, "_blank")
            }}
          >
            Consulta General de {categoryName}
          </Button>
        </div>
      </div>
    </section>
  )
}
