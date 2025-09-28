import { Instagram, Facebook, MessageCircle, Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y Descripción */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Musa Rosa</h3>
            <p className="text-white/90 text-sm leading-relaxed">
              Tu centro de estética de confianza. Resaltamos tu belleza natural con profesionalismo y cuidado
              personalizado.
            </p>
          </div>

          {/* Información de Contacto */}
          <div className="text-center">
            <h4 className="font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-2 text-sm text-white/90">
              <p>Calle Sucre y Pérez Pareja</p>
              <p>Junto a la notaría 2 y pizzería el artesano</p>
              <p>📞 0959934664</p>
              <p>✉️ luysanacastillo@hotmail.com</p>
              <p>🕐 8:00 AM - 7:00 PM</p>
            </div>
          </div>

          {/* Redes Sociales */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-white mb-4">Síguenos</h4>
            <div className="flex justify-center md:justify-end space-x-4 mb-4">
              <a
                href="https://www.instagram.com/musa_rosa20/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://www.tiktok.com/@musa_rosa20"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <a
                href="https://wa.me/593959934664"
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
            </div>
            <p className="text-xs text-white/80">Comparte tu experiencia con #MusaRosa</p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-white/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/80">
            <p>© {currentYear} Musa Rosa. Todos los derechos reservados.</p>
            <p className="flex items-center mt-2 md:mt-0">
              Hecho con <Heart className="w-4 h-4 mx-1 text-white" /> para realzar tu belleza
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
