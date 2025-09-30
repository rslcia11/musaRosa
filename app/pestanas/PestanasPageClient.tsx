"use client"
import ServiceLayout from "@/components/service-layout"
import ServiceHero from "@/components/service-hero"
import ServiceList from "@/components/service-list"
import OurWork from "@/components/our-work"
import { useScrollToTop } from "@/hooks/use-scroll-to-top"

const pestanasServices = [
  {
    name: "Lifting de Pestañas",
    description:
      "Tratamiento que levanta y curva tus pestañas naturales desde la raíz, dándoles una apariencia más larga y definida sin necesidad de extensiones.",
    duration: "45 - 60 minutos",
    resultDuration: "4 - 6 semanas",
    benefits: [
      "Efecto natural y duradero",
      "No requiere mantenimiento diario",
      "Ideal para quienes buscan un efecto rizado y elegante sin usar rizador ni máscara",
      "Seguro y no daña la pestaña natural",
    ],
    image: "/eyelash-lifting-treatment.jpg",
  },
  {
    name: "Extensiones de Pestañas Pelo a Pelo",
    description:
      "Un tratamiento que realza tu mirada aplicando pestañas una a una sobre tus naturales, logrando un acabado natural y personalizado.",
    duration: "1:30min - 2 horas",
    resultDuration: "4 - 6 semanas",
    benefits: [
      "Personalización según tu estilo",
      "Mirada más expresiva y definida",
      "Olvídate del maquillaje diario",
    ],
    tipos: [
      {
        name: "Clásicas",
        description: "Natural y elegante, ideal para un look discreto.",
      },
      {
        name: "Efecto Rímel",
        description:
          "Intensidad y definición, como si llevaras máscara de pestañas todo el día.",
      },
      {
        name: "Híbridas",
        description:
          "Combinación de clásicas y volumen, para una mirada más llamativa.",
      },
      {
        name: "Volumen",
        description:
          "Pestañas más densas y dramáticas, perfectas para quienes aman un efecto impactante.",
      },
    ],
    image: "/professional-eyelash-extensions-treatment.jpg",
  },
]

export default function PestanasPageClient() {
  useScrollToTop()

  return (
    <ServiceLayout>
      <ServiceHero
        title="Tratamientos de Pestañas"
        subtitle=""
        description="Transforma tu mirada con nuestros exclusivos tratamientos de pestañas diseñados para realzar tu belleza natural. Ofrecemos técnicas profesionales que aportan volumen, curvatura y definición, logrando un efecto impactante sin necesidad de maquillaje diario."
        image="/professional-eyelash-extensions-treatment.jpg"
      />

      <ServiceList
        title="Nuestros Servicios de Pestañas"
        services={pestanasServices}
        categoryName="Pestañas"
      />

      {/* ✅ CAMBIO: Ahora pasa la categoría específica */}
      <OurWork category="Pestañas" />
    </ServiceLayout>
  )
}
