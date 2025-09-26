interface ServiceHeroProps {
  title: string
  subtitle: string
  description: string
  image: string
}

export default function ServiceHero({ title, subtitle, description, image }: ServiceHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${image})` }}>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-balance drop-shadow-lg">{title}</h1>
        <p className="text-xl md:text-2xl mb-6 text-balance drop-shadow-md">{subtitle}</p>
        <p className="text-lg text-white/90 max-w-2xl mx-auto text-pretty drop-shadow-sm">{description}</p>
      </div>
    </section>
  )
}
