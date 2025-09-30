"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram, X, Play } from "lucide-react"

// ✅ Datos organizados por categorías
const workData = {
  Pestañas: [
    {
      id: 6,
      src: "/imagen1.jpeg",
      alt: "Imagen 1 - Tratamiento especial",
      category: "Pestañas",
      description: "Pestañas clasicas",
      type: "image",
    },
    {
      id: 7,
      src: "/imagen3.jpeg",
      alt: "Imagen 1 - Tratamiento especial",
      category: "Pestañas",
      description: "Extensiones Pelo a Pelo",
      type: "image",
    },
    {
      id: 2,
      src: "/video2.mp4",
      alt: "Microblading de cejas - Resultado",
      category: "Pestañas",
      description: "Pestañas pelo a pelo volumen ruso.",
      type: "video",
    },
    {
      id: 3,
      src: "/video3.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Pestañas",
      description: "Pestañas pelo a pelo clásicas.",
      type: "video",
    },
    {
      id: 4,
      src: "/video4.mp4",
      alt: "Masaje corporal relajante",
      category: "Pestañas",
      description: "",
      type: "video",
    },
    {
      id: 5,
      src: "/video5.mp4",
      alt: "Lifting de pestañas",
      category: "Pestañas",
      description: "Lifting de pestañas",
      type: "video",
    },
  ],
  Cejas: [
    {
      id: 1,
      src: "/video1.mp4",
      alt: "Extensiones de pestañas - Antes y después",
      category: "Cejas",
      description: "Depilación y pigmentación de cejas",
      type: "video",
    },
    {
      id: 3,
      src: "/video3.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Cejas",
      description: "Diseño y depilación de cejas",
      type: "video",
    },
    {
      id: 4,
      src: "/video4.mp4",
      alt: "Masaje corporal relajante",
      category: "Cejas",
      description: "",
      type: "video",
    },
    {
      id: 5,
      src: "/video5.mp4",
      alt: "Cejas - Resultado",
      category: "Cejas",
      description: "Laminado de cejas",
      type: "video",
    },
    {
      id: 8,
      src: "/video6.mp4",
      alt: "Extensiones de pestañas - Antes y después",
      category: "Cejas",
      description: "Depilación con hilo y pigmentación de cejas",
      type: "video",
    },
    {
      id: 15,
      src: "/video13.mp4",
      alt: "Cejas",
      category: "Cejas",
      description: "Depilación de cejas con hilo",
      type: "video",
    },
    {
      id: 16,
      src: "/video14.mp4",
      alt: "Cejas",
      category: "Cejas",
      description: "Diseño, depilación y pigmentación de cejas",
      type: "video",
    },
    {
      id: 17,
      src: "/video15.mp4",
      alt: "Cejas",
      category: "Cejas",
      description: "Depilación y pigmentación de cejas",
      type: "video",
    },
  ],
  Faciales: [
    {
      id: 9,
      src: "/video7.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Faciales",
      description: "",
      type: "video",
    },
    {
      id: 12,
      src: "/video10.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Faciales",
      description: "",
      type: "video",
    },
    {
      id: 13,
      src: "/video11.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Faciales",
      description: "",
      type: "video",
    },
    {
      id: 14,
      src: "/video12.mp4",
      alt: "Dermaplaning - Resultado",
      category: "Faciales",
      description: "",
      type: "video",
    },
  ],
  Corporales: [
    {
      id: 10,
      src: "/video8.mp4",
      alt: "Corporal",
      category: "Tratamiento Corporal",
      description: "Masaje relajante corporal",
      type: "video",
    },
    {
      id: 11,
      src: "/video9.mp4",
      alt: "Corporal",
      category: "Tratamiento Corporal",
      description: "Masaje relajante infantil",
      type: "video",
    },
  ]
}

// ✅ NUEVO: Videos específicos para el HOME (EXACTAMENTE 6)
const homeWorkData = [
  {
      id: 9,
      src: "/video7.mp4",
      alt: "Tratamiento facial - Resultado",
      category: "Faciales",
      description: "",
      type: "video",
    },
  {
    id: 102,
    src: "/video2.mp4",
    alt: "Microblading de cejas - Resultado",
    category: "Pestañas",
    description: "Pestañas pelo a pelo volumen ruso.",
    type: "video" as const,
  },
  {
      id: 10,
      src: "/video8.mp4",
      alt: "Corporal",
      category: "Tratamiento Corporal",
      description: "Masaje relajante corporal",
      type: "video",
    },
  {
      id: 1,
      src: "/video1.mp4",
      alt: "Extensiones de pestañas - Antes y después",
      category: "Cejas",
      description: "Depilación y pigmentación de cejas",
      type: "video",
    },
  {
    id: 105,
    src: "/imagen1.jpeg",
    alt: "Imagen 1 - Tratamiento especial",
    category: "Pestañas",
    description: "Pestañas clasicas",
    type: "image" as const,
  },
  {
    id: 106,
    src: "/video5.mp4",
    alt: "Lifting de pestañas",
    category: "Pestañas",
    description: "Lifting de pestañas",
    type: "video" as const,
  },
] as const

// ✅ Props interface
interface OurWorkProps {
  category?: 'Pestañas' | 'Cejas' | 'Faciales' | 'Corporales' | 'General'
}

export default function OurWork({ category }: OurWorkProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  // ✅ Filtrar contenido según la categoría
  const getWorkImages = () => {
    if (!category) {
      // Si no hay categoría (home), mostrar SOLO los 6 videos seleccionados
      return homeWorkData
    }
    
    // Si hay categoría, mostrar solo esa categoría
    return workData[category] || []
  }

  const workImages = getWorkImages()

  // Función para manejar el hover sobre los videos
  const handleMouseEnter = (index: number) => {
    const video = videoRefs.current[index]
    if (video) {
      video.muted = true
      video.play().catch(e => console.log("Autoplay prevented:", e))
    }
  }

  // Función para manejar cuando el mouse sale del video
  const handleMouseLeave = (index: number) => {
    const video = videoRefs.current[index]
    if (video) {
      video.pause()
      video.currentTime = 0
    }
  }

  // ✅ MODAL ACTUALIZADO: bordes reducidos, texto encima, blur
  const ImageModal = ({ image, onClose }: { image: (typeof workImages)[0]; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] border-2 border-black flex flex-col backdrop-blur-sm">
        <div className="relative flex-1 min-h-0 p-0 flex items-center justify-center">
          <div className="w-full h-full flex flex-col items-center justify-start p-2 pt-0">
            <div className="text-center mb-3">
              <h3 className="text-xl font-serif font-bold text-primary">{image.category}</h3>
              <p className="text-muted-foreground text-sm">{image.description}</p>
            </div>

            {image.type === "video" ? (
              <video
                src={image.src}
                controls
                loop
                muted={false}
                autoPlay
                playsInline
                preload="metadata"
                className="w-auto h-auto max-w-full max-h-[70vh] object-contain mx-auto"
              />
            ) : (
              <img
                src={image.src}
                alt={image.alt}
                className="w-auto h-auto max-w-full max-h-[70vh] object-contain mx-auto"
              />
            )}
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={onClose} className="absolute top-4 right-4">
          <X size={20} />
        </Button>
      </div>
    </div>
  )

  // ✅ Si no hay contenido para la categoría, no mostrar nada
  if (workImages.length === 0) {
    return null
  }

  return (
    <section id="nuestro-trabajo" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Nuestro <span className="text-primary">Trabajo</span>
            {category && <span className="text-base font-normal text-muted-foreground block mt-2">
              - {category} -
            </span>}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {category 
              ? `Descubre los increíbles resultados de nuestros tratamientos de ${category.toLowerCase()}`
              : "Descubre los increíbles resultados que logramos con nuestros tratamientos profesionales"
            }
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {workImages.map((image, index) => (
            <Card
              key={image.id}
              className="group hover:shadow-xl transition-all duration-500 border-2 border-black bg-background cursor-pointer hover:scale-105 hover:-translate-y-2 p-0 gap-0 flex flex-col h-full"
              onClick={() => setSelectedImage(image.id)}
              onMouseEnter={() => image.type === "video" && handleMouseEnter(index)}
              onMouseLeave={() => image.type === "video" && handleMouseLeave(index)}
            >
              <CardContent className="p-0 flex-1">
                <div className="relative overflow-hidden rounded-t-lg h-full">
                  {image.type === "video" ? (
                    <div className="relative w-full h-full overflow-hidden">
                      <video
                        ref={(el) => {
                          if (el !== null) {
                            videoRefs.current[index] = el;
                          }
                        }}
                        src={image.src}
                        className="w-full h-full object-cover"
                        playsInline
                        preload="metadata"
                        muted
                        loop
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="relative">
                          <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/40 transition-all duration-300 hover:scale-110 shadow-2xl">
                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover absolute inset-0 group-hover:scale-110 group-hover:rotate-1 transition-all duration-500 filter group-hover:brightness-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                              <div class="w-full h-full bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center">
                                <div class="text-center text-pink-600">
                                  <div class="text-4xl mb-2">🖼️</div>
                                  <div class="text-sm font-semibold">${image.category}</div>
                                </div>
                              </div>
                            `;
                          }
                        }}
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <p className="font-semibold text-white text-lg">{image.category}</p>
                    <p className="text-sm text-white/90">{image.description}</p>
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-3 h-3 bg-white rounded-full shadow-lg"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center space-y-6">
          <div className="bg-background p-8 rounded-lg border-2 border-black max-w-md mx-auto hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h3 className="text-xl font-serif font-semibold text-foreground mb-4">
              ¡Síguenos en Nuestras Redes Sociales!
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Ve más de nuestro trabajo y mantente al día con las últimas tendencias
            </p>

            <div className="flex justify-center items-center space-x-4">
              <button
                className="flex items-center justify-center bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 border-2 border-black hover:scale-110 hover:shadow-lg hover:-translate-y-1"
                onClick={() => window.open("https://www.instagram.com/musa_rosa20/", "_blank")}
              >
                <Instagram className="w-5 h-5 mr-2" />
                <span>Instagram</span>
              </button>

              <button
                className="flex items-center justify-center bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 border-2 border-black hover:scale-110 hover:shadow-lg hover:-translate-y-1"
                onClick={() => window.open("https://www.tiktok.com/@musa_rosa20", "_blank")}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
                <span>TikTok</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedImage !== null && (
        <ImageModal image={workImages.find(i => i.id === selectedImage)!} onClose={() => setSelectedImage(null)} />
      )}
    </section>
  )
}