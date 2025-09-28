export default function MissionVision() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Misión */}
          <div id="mision" className="bg-card rounded-lg p-8 md:p-10 shadow-lg hover:shadow-2xl transition-shadow duration-300 border">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 border-2 border-primary">
                <span className="text-2xl text-primary">🎯</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Nuestra Misión</h2>
            </div>

            <p className="text-foreground leading-relaxed text-pretty">
              En Musa Rosa nos dedicamos a resaltar la belleza natural de cada mujer a través de servicios profesionales
              de pestañas, cejas, faciales y corporales. Trabajamos con productos de alta calidad y técnicas
              especializadas, creando experiencias de confianza, cuidado y bienestar que inspiran seguridad y amor
              propio en nuestras clientas.
            </p>
          </div>

          {/* Visión */}
          <div id="vision" className="bg-card rounded-lg p-8 md:p-10 shadow-lg hover:shadow-2xl transition-shadow duration-300 border">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4 border-2 border-secondary">
                <span className="text-2xl text-primary">🌟</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">Nuestra Visión</h2>
            </div>

            <p className="text-foreground leading-relaxed text-pretty">
              Ser el centro de estética de referencia en la ciudad, reconocido por ofrecer experiencias únicas que
              combinan profesionalismo, innovación y calidez, logrando que cada mujer que nos visite se sienta más
              segura, radiante y empoderada con su belleza natural.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
