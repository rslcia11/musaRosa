import type { Metadata } from "next"
import FacialPageClient from "./FacialPageClient"

export const metadata: Metadata = {
  title: "Tratamientos Faciales en Machachi | Musa Rosa - Limpieza y Anti-edad",
  description:
    "Tratamientos faciales profesionales en Machachi. Limpieza facial, hidratación, dermaplaning, lifting facial y más. Centro de estética Musa Rosa.",
  keywords:
    "tratamientos faciales Machachi, limpieza facial, hidratación facial, dermaplaning, lifting facial, mesoterapia facial",
}

export default function FacialPage() {
  return <FacialPageClient />
}
