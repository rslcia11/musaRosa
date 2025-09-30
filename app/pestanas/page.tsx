import type { Metadata } from "next"
import PestanasPageClient from "./PestanasPageClient"

export const metadata: Metadata = {
  title: "Extensiones y Lifting de Pestañas en Machachi | Musa Rosa",
  description:
    "Realza tu mirada con nuestros servicios de lifting y extensiones de pestañas pelo a pelo en Machachi. ¡Pestañas perfectas en Musa Rosa!",
  keywords:
    "lifting de pestañas Machachi, extensiones de pestañas Machachi, pestañas pelo a pelo Machachi, volumen ruso Machachi",
}

export default function PestanasPage() {
  return <PestanasPageClient />
}
