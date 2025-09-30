import type { Metadata } from "next"
import CejasPageClient from "./CejasPageClient"

export const metadata: Metadata = {
  title: "Tratamientos de Cejas en Machachi | Musa Rosa - Diseño y Laminado",
  description:
    "Expertos en diseño de cejas, depilación, pigmentación con henna y tinte híbrido, y laminado de cejas en Machachi. ¡Luce unas cejas perfectas en Musa Rosa!",
  keywords:
    "diseño de cejas Machachi, depilación de cejas, pigmentación con henna, tinte híbrido de cejas, laminado de cejas Machachi",
}

export default function CejasPage() {
  return <CejasPageClient />
}
