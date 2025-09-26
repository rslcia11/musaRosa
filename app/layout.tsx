import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Musa Rosa - Salón de Belleza en Machachi | Extensiones de Pestañas, Microblading y Faciales",
  description:
    "🌸 Salón de belleza profesional en Machachi especializado en extensiones de pestañas, microblading de cejas, tratamientos faciales y corporales. ✨ Resalta tu belleza natural con técnicas avanzadas y productos premium. Reserva tu cita al 0959934664",
  keywords:
    "salón de belleza Machachi, extensiones de pestañas Machachi, microblading cejas Ecuador, tratamientos faciales profesionales, depilación láser, centro de estética Machachi, belleza natural, pestañas postizas, cejas perfectas, facial anti-edad, cuidado de la piel, Musa Rosa belleza, salón cerca pizzería El Artesano",
  authors: [{ name: "Musa Rosa Salón de Belleza" }],
  creator: "Musa Rosa",
  publisher: "Musa Rosa Salón de Belleza",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",

  // Open Graph para redes sociales
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "https://musarosa.com",
    siteName: "Musa Rosa - Salón de Belleza",
    title: "Musa Rosa - Salón de Belleza en Machachi | Extensiones de Pestañas y Microblading",
    description:
      "🌸 Salón de belleza profesional en Machachi. Extensiones de pestañas, microblading, faciales y más. ✨ Resalta tu belleza natural. Reserva: 0959934664",
    images: [
      {
        url: "/elegant-beauty-salon-interior-with-soft-pink-light.jpg",
        width: 1200,
        height: 630,
        alt: "Musa Rosa - Salón de Belleza en Machachi, interior elegante con tratamientos de pestañas y cejas",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    site: "@musarosa",
    creator: "@musarosa",
    title: "Musa Rosa - Salón de Belleza en Machachi | Extensiones de Pestañas",
    description:
      "🌸 Salón de belleza profesional en Machachi. Extensiones de pestañas, microblading, faciales. Reserva: 0959934664",
    images: ["/elegant-beauty-salon-interior-with-soft-pink-light.jpg"],
  },

  // Datos adicionales para SEO local
  other: {
    "geo.region": "EC-P",
    "geo.placename": "Machachi",
    "geo.position": "-0.5107;-78.5655",
    ICBM: "-0.5107, -78.5655",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${sourceSans.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              name: "Musa Rosa",
              description:
                "Salón de belleza profesional especializado en extensiones de pestañas, microblading de cejas, tratamientos faciales y corporales en Machachi, Ecuador.",
              url: "https://musarosa.com",
              telephone: "+593959934664",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Calle Sucre y Pérez Pareja, junto a la Pizzería El Artesano",
                addressLocality: "Machachi",
                addressRegion: "Pichincha",
                addressCountry: "EC",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -0.5107,
                longitude: -78.5655,
              },
              openingHours: "Mo-Sa 09:00-18:00",
              priceRange: "$$",
              servedCuisine: [],
              serviceType: [
                "Extensiones de Pestañas",
                "Microblading de Cejas",
                "Tratamientos Faciales",
                "Tratamientos Corporales",
                "Depilación",
                "Cuidado de la Piel",
              ],
              areaServed: "Machachi, Ecuador",
              sameAs: ["https://www.instagram.com/musa_rosa20?igsh=bjlqZmtwcmI0N2hj", "www.tiktok.com/@musa_rosa20"],
            }),
          }}
        />
        <meta name="geo.region" content="EC-P" />
        <meta name="geo.placename" content="Machachi" />
        <meta name="geo.position" content="-0.5107;-78.5655" />
        <meta name="ICBM" content="-0.5107, -78.5655" />
        <meta name="format-detection" content="telephone=yes" />
        <link rel="canonical" href="https://musarosa.com" />
      </head>
      <body>{children}</body>
    </html>
  )
}
