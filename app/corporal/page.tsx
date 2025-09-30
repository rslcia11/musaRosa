import type { Metadata } from "next"
import CorporalPageClient from "./CorporalPageClient"

export const metadata: Metadata = {
  title: "Tratamientos Corporales en Machachi | Musa Rosa - Masajes y Reductores",
  description:
    "Ofrecemos masajes relajantes, paquetes reductivos y drenajes linfáticos en Machachi. ¡Relájate y moldea tu figura en Musa Rosa!",
  keywords:
    "masajes relajantes Machachi, paquetes reductivos Machachi, drenaje linfático Machachi, tratamientos corporales Machachi",
}

export default function CorporalPage() {
  return <CorporalPageClient />
}
