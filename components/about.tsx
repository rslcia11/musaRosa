export default function About() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
            Centro de Estética <span className="text-primary">Musa Rosa</span> en Machachi
          </h2>

          <div className="bg-card rounded-lg p-8 md:p-12 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-primary/20">
            <p className="text-lg md:text-xl text-card-foreground leading-relaxed text-pretty">
              Musa Rosa es el salón de belleza líder en Machachi, especializado en tratamientos profesionales de pestañas , cejas, faciales y corporales.Ubicados
              estratégicamente junto a la Pizzería El Artesano en la Calle Sucre y Pérez Pareja, ofrecemos técnicas
              avanzadas de belleza con productos premium para realzar tu belleza natural y aumentar tu confianza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">✨</span>
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                Técnicas Profesionales
              </h3>
              <p className="text-muted-foreground">
                Especialistas certificados en todos los servicios que ofrecemos
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white border-2 border-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">💎</span>
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                Productos Premium
              </h3>
              <p className="text-muted-foreground">
                Utilizamos productos de alta calidad en todos nuestros tratamientos
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">🌸</span>
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                Belleza Natural 
              </h3>
              <p className="text-muted-foreground">El mejor centro de estética para resaltar tu belleza</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
