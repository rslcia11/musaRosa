"use client"
import ServiceLayout from "@/components/service-layout"
import ServiceHero from "@/components/service-hero"
import ServiceList from "@/components/service-list"
import OurWork from "@/components/our-work"
import { useScrollToTop } from "@/hooks/use-scroll-to-top"

const corporalServices = [
  {
    name: "Masajes Relajantes",
    description:
      "Masajes terapéuticos diseñados para liberar tensiones, reducir el estrés y proporcionar una relajación profunda de cuerpo y mente.",
    duration: "60-90 minutos",
    benefits: [
      "Reduce tensión muscular",
      "Alivia el estrés y ansiedad",
      "Mejora la circulación sanguínea",
      "Proporciona relajación profunda",
    ],
    image: "/relaxing-body-massage-treatment.jpg",
  },
  {
    name: "Paquetes Reductivos",
    description:
      "Tratamientos especializados que combinan técnicas de masaje, productos reductivos y tecnología para modelar la figura.",
    duration: "90-120 minutos",
    benefits: [
      "Reduce medidas corporales",
      "Mejora la apariencia de la piel",
      "Estimula la circulación",
      "Efecto modelador y tonificante",
    ],
    image: "/body-contouring-treatment.jpg",
  },
  {
    name: "Drenajes Linfáticos",
    description:
      "Técnica especializada de masaje suave que estimula el sistema linfático para eliminar toxinas y reducir la retención de líquidos.",
    duration: "75-90 minutos",
    benefits: [
      "Elimina toxinas del organismo",
      "Reduce retención de líquidos",
      "Mejora la circulación linfática",
      "Efecto desinflamatorio natural",
    ],
    image: "/imagen2.jpg",
  },
]

export default function CorporalPageClient() {
  useScrollToTop()

  return (
    <ServiceLayout>
      <ServiceHero
        title="Tratamientos Corporales"
        subtitle="Bienestar y Relajación Completa"
        description="Tratamientos corporales profesionales en Machachi. Masajes terapéuticos y tratamientos especializados para tu bienestar integral."
        image="/body-massage-and-spa-treatment.jpg"
      />

      <ServiceList title="Nuestros Tratamientos Corporales" services={corporalServices} categoryName="Corporales" />

      {/* ✅ CAMBIO: Ahora pasa la categoría específica */}
      <OurWork category="Corporales" />
    </ServiceLayout>
  )
}
