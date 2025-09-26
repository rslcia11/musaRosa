"use client"

import { Button } from "@/components/ui/button"

export default function Hero() {
  const handleReservaCita = () => {
    const message =
      "Hola, mi nombre es _____ y estoy interesada en reservar una cita en Musa Rosa. Me gustaría más información sobre sus servicios."
    window.open(`https://wa.me/593959934664?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img
          src="/elegant-beauty-salon-interior-with-soft-pink-light.jpg"
          alt="Musa Rosa - Salón de Belleza en Machachi especializado en extensiones de pestañas, microblading de cejas y tratamientos faciales profesionales"
          className="w-full h-full object-cover"
        />
        {/* reducing background overlay opacity from 70% to 30% to make it less dark */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 text-balance drop-shadow-2xl animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
            <span style={{ color: "#ffffff" }}>Salón de Belleza en</span>
            <span
              className="text-pink-400 hover:text-pink-300 transition-colors duration-300"
              style={{ color: "#f472b6" }}
            >
              {" "}
              Machachi{" "}
            </span>
            <span style={{ color: "#ffffff" }}>- Despierta tu Belleza Natural</span>
          </h1>

          <p
            className="text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto text-pretty drop-shadow-2xl animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-300"
            style={{ color: "#ffffff" }}
          >
            Musa Rosa es tu centro de estética profesional en Machachi. Especialistas en extensiones de pestañas,
            microblading de cejas, tratamientos faciales anti-edad y cuidado corporal. Ubicados junto a la Pizzería El
            Artesano.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-500">
            <Button
              size="lg"
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 text-lg font-semibold border-2 border-white shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
              onClick={handleReservaCita}
              style={{ backgroundColor: "#ec4899", color: "#ffffff" }}
            >
              Reserva tu Cita - WhatsApp
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-pink-500 px-8 py-3 text-lg bg-transparent shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
              onClick={() => document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" })}
              style={{ borderColor: "#ffffff", color: "#ffffff" }}
            >
              Ver Servicios de Belleza
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
          onClick={() => document.getElementById("servicios")?.scrollIntoView({ behavior: "smooth" })}
          style={{ borderColor: "#ffffff" }}
        >
          <div
            className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"
            style={{ backgroundColor: "#ffffff" }}
          ></div>
        </div>
      </div>
    </section>
  )
}
