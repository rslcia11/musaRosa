import { Instagram, Facebook, MessageCircle, Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y Descripción */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">Musa Rosa</h3>
            <p className="text-background/80 text-sm leading-relaxed">
              Tu centro de estética de confianza. Resaltamos tu belleza natural con profesionalismo y cuidado
              personalizado.
            </p>
          </div>

          {/* Información de Contacto */}
          <div className="text-center">
            <h4 className="font-semibold text-background mb-4">Contacto</h4>
            <div className="space-y-2 text-sm text-background/80">
              <p>Calle Sucre y Pérez Pareja</p>
              <p>Junto a la notaría 2 y pizzería el artesano</p>
              <p>📞 0959934664</p>
              <p>✉️ luysanacastillo@hotmail.com</p>
              <p>🕐 8:00 AM - 7:00 PM</p>
            </div>
          </div>

          {/* Redes Sociales */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-background mb-4">Síguenos</h4>
            <div className="flex justify-center md:justify-end space-x-4 mb-4">
              <a
                href="#"
                className="w-10 h-10 bg-background/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-background" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/10 hover:bg-primary/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-background" />
              </a>
              <a
                href="https://wa.me/593959934664"
                className="w-10 h-10 bg-background/10 hover:bg-secondary/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-background" />
              </a>
            </div>
            <p className="text-xs text-background/60">Comparte tu experiencia con #MusaRosa</p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-background/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-background/60">
            <p>© {currentYear} Musa Rosa. Todos los derechos reservados.</p>
            <p className="flex items-center mt-2 md:mt-0">
              Hecho con <Heart className="w-4 h-4 mx-1 text-secondary" /> para realzar tu belleza
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
