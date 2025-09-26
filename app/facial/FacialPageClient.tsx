"use client"
import ServiceLayout from "@/components/service-layout"
import ServiceHero from "@/components/service-hero"
import ServiceList from "@/components/service-list"
import OurWork from "@/components/our-work"
import { useScrollToTop } from "@/hooks/use-scroll-to-top"

const facialServices = [
  {
    name: "Limpieza Facial Básica",
    description:
      "Limpieza profunda que elimina impurezas, células muertas y exceso de grasa, dejando la piel fresca y radiante.",
    duration: "45-60 minutos",
    benefits: [
      "Elimina impurezas y puntos negros",
      "Desobstruye los poros",
      "Piel más limpia y suave",
      "Mejora la textura de la piel",
    ],
    image: "/basic-facial-cleansing-treatment.jpg",
  },
  {
    name: "Limpieza Facial Profunda",
    description:
      "Tratamiento intensivo que incluye exfoliación, extracción profunda, mascarillas especializadas e hidratación.",
    duration: "75-90 minutos",
    benefits: [
      "Limpieza profunda de poros",
      "Extracción profesional",
      "Renovación celular",
      "Piel visiblemente más clara",
    ],
    image: "/deep-facial-cleansing-treatment.jpg",
  },
  {
    name: "Hidratación Facial",
    description:
      "Tratamiento especializado para restaurar la hidratación natural de la piel con productos específicos según tu tipo de piel.",
    duration: "60-75 minutos",
    benefits: [
      "Restaura la hidratación natural",
      "Reduce líneas de expresión",
      "Piel más suave y flexible",
      "Efecto anti-edad inmediato",
    ],
    image: "/facial-hydration-treatment.jpg",
  },
  {
    name: "Dermaplaning",
    description:
      "Exfoliación física que elimina células muertas y vello facial fino, revelando una piel más suave y luminosa.",
    duration: "45-60 minutos",
    benefits: [
      "Exfoliación profunda",
      "Elimina vello facial fino",
      "Piel más suave al tacto",
      "Mejor absorción de productos",
    ],
    image: "/dermaplaning-facial-treatment.jpg",
  },
  {
    name: "Lifting Facial",
    description:
      "Tratamiento anti-edad que utiliza técnicas avanzadas para tensar y reafirmar la piel, reduciendo signos de envejecimiento.",
    duration: "90-120 minutos",
    benefits: [
      "Efecto tensor inmediato",
      "Reduce arrugas y líneas",
      "Reafirma la piel",
      "Estimula la producción de colágeno",
    ],
    image: "/facial-lifting-treatment.jpg",
  },
  {
    name: "Yoga Facial",
    description:
      "Técnica natural que combina masajes y ejercicios faciales para tonificar músculos y mejorar la circulación.",
    duration: "60-75 minutos",
    benefits: [
      "Tonifica músculos faciales",
      "Mejora la circulación",
      "Reduce tensión facial",
      "Efecto relajante y rejuvenecedor",
    ],
    image: "/facial-yoga-treatment.jpg",
  },
  {
    name: "Yesoterapia",
    description:
      "Tratamiento con mascarillas de yeso enriquecidas con principios activos para reafirmar y nutrir la piel profundamente.",
    duration: "75-90 minutos",
    benefits: [
      "Efecto reafirmante intenso",
      "Nutrición profunda",
      "Mejora la elasticidad",
      "Piel más firme y tonificada",
    ],
    image: "/yesotherapy-facial-treatment.jpg",
  },
  {
    name: "Mesoterapia Facial",
    description:
      "Tratamiento avanzado con microinyecciones de vitaminas y ácido hialurónico para rejuvenecer y revitalizar la piel.",
    duration: "60-75 minutos",
    benefits: [
      "Hidratación profunda",
      "Estimula renovación celular",
      "Reduce arrugas finas",
      "Piel más luminosa y joven",
    ],
    image: "/facial-mesotherapy-treatment.jpg",
  },
]

export default function FacialPageClient() {
  useScrollToTop()

  return (
    <ServiceLayout>
      <ServiceHero
        title="Tratamientos Faciales"
        subtitle="Cuidado Profesional para tu Piel"
        description="Tratamientos faciales especializados en Machachi. Desde limpiezas básicas hasta tratamientos anti-edad avanzados para todo tipo de piel."
        image="/relaxing-facial-treatment-in-spa.jpg"
      />

      <ServiceList title="Nuestros Tratamientos Faciales" services={facialServices} categoryName="Faciales" />

      {/* ✅ CAMBIO: Ahora pasa la categoría específica */}
      <OurWork category="Faciales" />
    </ServiceLayout>
  )
}