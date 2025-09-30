"use client"
import ServiceLayout from "@/components/service-layout"
import ServiceHero from "@/components/service-hero"
import ServiceList from "@/components/service-list"
import OurWork from "@/components/our-work"
import { useScrollToTop } from "@/hooks/use-scroll-to-top"

const cejasServices = [
  {
    name: "Diseño y Depilación",
    description:
      "Diseño personalizado de cejas según la forma de tu rostro, incluyendo depilación profesional para lograr la forma perfecta.",
    duration: "30-45 minutos",
    benefits: [
      "Forma personalizada según tu rostro",
      "Técnica profesional de depilación",
      "Resultado inmediato",
      "Realza tus facciones naturales",
    ],
    image: "/eyebrow-design-and-shaping.jpg",
  },
  {
    name: "Diseño, Depilación y Pigmentación con Henna",
    description:
      "Servicio completo que incluye diseño, depilación y pigmentación natural con henna para un color duradero y natural.",
    duration: "60-75 minutos",
    benefits: ["Color natural y duradero", "Cubre espacios vacíos", "Producto 100% natural", "Duración de 2-4 semanas"],
    image: "/eyebrow-henna-treatment.jpg",
  },
  {
    name: "Diseño, Depilación y Pigmentación con Tinte Híbrido",
    description:
      "Tratamiento avanzado con tinte híbrido que pigmenta tanto el vello como la piel para un resultado más intenso y duradero.",
    duration: "60-75 minutos",
    benefits: ["Mayor duración que la henna", "Color más intenso", "Pigmenta vello y piel", "Duración de 4-6 semanas"],
    image: "/eyebrow-hybrid-tint-treatment.jpg",
  },
  {
    name: "Laminado de Cejas",
    description:
      "Tratamiento que reorganiza y fija los vellos de las cejas en la dirección deseada, creando un efecto de cejas más pobladas y definidas.",
    duration: "45-60 minutos",
    benefits: [
      "Efecto de cejas más pobladas",
      "Vellos organizados y fijos",
      "Resultado natural",
      "Duración de 6-8 semanas",
    ],
    image: "/eyebrow-lamination-treatment.jpg",
  },
]

export default function CejasPageClient() {
  useScrollToTop()

  return (
    <ServiceLayout>
      <ServiceHero
        title="Tratamientos de Cejas"
        subtitle=""
        description="Realza la expresión de tu rostro con nuestros completos tratamientos de cejas. Ofrecemos desde diseño y depilación, hasta técnicas de pigmentación con henna o tinte híbrido, adaptadas a tu estilo y tono de piel. Además, con nuestro exclusivo laminado de cejas, logramos un acabado definido, elegante y duradero."
        image="/eyebrow-shaping-and-microblading-treatment.jpg"
      />

      <ServiceList title="Nuestros Servicios de Cejas" services={cejasServices} categoryName="Cejas" />

      {/* ✅ CAMBIO: Ahora pasa la categoría específica */}
      <OurWork category="Cejas" />
    </ServiceLayout>
  )
}
