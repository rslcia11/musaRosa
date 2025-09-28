import { MapPin, Mail, Clock, Phone, Instagram, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function Contact() {
  return (
    <section id="contacto" className="py-16 md:py-24 bg-gradient-to-b from-white to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Ponte en <span className="text-primary">Contacto</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Estamos aquí para atenderte. Reserva tu cita o consulta cualquier duda que tengas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Información de Contacto */}
          <div className="space-y-4 md:space-y-6">
            <Card className="bg-background border-2 border-black shadow-sm hover:shadow-primary/20 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-primary/20 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 text-sm md:text-base">
                      Dirección
                    </h3>
                    <p className="text-muted-foreground text-pretty mb-2 text-sm md:text-base">
                      Calle Sucre y Pérez Pareja junto a la notaría 2 y pizzería el artesano
                    </p>
                    <a
                      href="https://www.google.com/maps/search/Musa%20Rosa%2CJunto%20a%20la%20Pizzer%C3%ADa%20El%20Artesano%2C%20Machachi%2C%20Calle%20Sucre%20y%20P%C3%A9rez%20Pareja/@-0.5107,-78.5655,17z?hl=es"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-all duration-300 text-xs md:text-sm font-medium hover:translate-x-1 inline-block"
                    >
                      Ver en Google Maps →
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/20 shadow-sm hover:shadow-primary/20 hover:shadow-lg hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-primary/20 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 text-sm md:text-base">
                      Teléfono
                    </h3>
                    <a
                      href="tel:0959934664"
                      className="text-muted-foreground hover:text-secondary transition-colors duration-300 hover:scale-105 inline-block text-sm md:text-base"
                    >
                      0959934664
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-2 border-black hover:shadow-xl hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-black group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 text-sm md:text-base">
                      Correo Electrónico
                    </h3>
                    <a
                      href="mailto:luysanacastillo@hotmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-105 inline-block text-sm md:text-base break-all"
                    >
                      luysanacastillo@hotmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-2 border-black hover:shadow-xl hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-black group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-secondary transition-colors duration-300 text-sm md:text-base">
                      Horario de Atención
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base">
                      Lunes a Domingo
                      <br />
                      8:00 AM - 7:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulario de Contacto y Redes Sociales */}
          <div className="space-y-4 md:space-y-6">
            <Card className="bg-background border-2 border-black hover:shadow-xl hover:scale-105 transition-all duration-300 group">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-serif font-semibold text-foreground mb-4 md:mb-6">
                  Reserva tu Cita
                </h3>

                <div className="space-y-4">
                  <div className="text-center p-4 md:p-6 bg-card rounded-lg border-2 border-black hover:scale-105 transition-all duration-300 group">
                    <MessageCircle className="w-10 h-10 md:w-12 md:h-12 text-secondary mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-semibold text-card-foreground mb-2 text-sm md:text-base">WhatsApp</h4>
                    <p className="text-muted-foreground text-xs md:text-sm mb-3 md:mb-4">
                      La forma más rápida de reservar tu cita
                    </p>
                    <a
                      href="https://wa.me/593959934664?text=Hola,%20me%20gustaría%20reservar%20una%20cita%20en%20Musa%20Rosa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-secondary hover:bg-secondary/90 text-secondary-foreground px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 border-2 border-black hover:scale-105 hover:shadow-lg text-sm md:text-base"
                    >
                      <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Reservar por WhatsApp
                    </a>
                  </div>

                  <div className="text-center p-4 md:p-6 bg-card rounded-lg border-2 border-black hover:scale-105 transition-all duration-300 group">
                    <Phone className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-semibold text-card-foreground mb-2 text-sm md:text-base">Llamada Directa</h4>
                    <p className="text-muted-foreground text-xs md:text-sm mb-3 md:mb-4">
                      Habla directamente con nosotras
                    </p>
                    <a
                      href="tel:0959934664"
                      className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 border-2 border-black hover:scale-105 hover:shadow-lg text-sm md:text-base"
                    >
                      <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                      Llamar Ahora
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background border-2 border-black hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-serif font-semibold text-foreground mb-4 md:mb-6 text-center">
                  ¡Síguenos en Nuestras Redes Sociales!
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm mb-4 md:mb-6 text-center">
                  Ve más de nuestro trabajo y mantente al día con las últimas tendencias
                </p>

                <div className="flex justify-center items-center space-x-4 md:space-x-6">
                  <a
                    href="https://www.instagram.com/musa_rosa20/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center group transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <div
                      className="w-12 h-12 md:w-16 md:h-16 text-white rounded-full hover:scale-125 hover:rotate-12 transition-all duration-300 border-2 border-black hover:shadow-lg flex items-center justify-center mb-2"
                      style={{ backgroundColor: "#e91e63" }}
                    >
                      <Instagram className="w-6 h-6 md:w-8 md:h-8" style={{ color: "#ffffff" }} />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                      Instagram
                    </span>
                  </a>

                  <a
                    href="https://www.tiktok.com/@musa_rosa20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center group transition-all duration-300"
                    aria-label="TikTok"
                  >
                    <div
                      className="w-12 h-12 md:w-16 md:h-16 text-white rounded-full hover:scale-125 hover:rotate-12 transition-all duration-300 border-2 border-black hover:shadow-lg flex items-center justify-center mb-2"
                      style={{ backgroundColor: "#1a1a1a" }}
                    >
                      <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="#ffffff">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                    <span className="text-xs md:text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                      TikTok
                    </span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
