import Image from "next/image"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end pb-20 md:pb-32">
      {/* Background image */}
      <Image
        src="/images/hero.jpg"
        alt="Интериор на Ember кафене и бар"
        fill
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1a1510]/65" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-200 mb-4">
          {"Кафене & Бар"}
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] text-balance max-w-3xl">
          Ember
        </h1>
        <p className="mt-6 max-w-lg text-lg text-white/75 leading-relaxed">
          Място, където ароматното кафе среща изисканите коктейли. От първата
          сутрешна глътка до последния вечерен тост.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#menu"
            className="inline-flex items-center px-7 py-3 text-sm font-medium uppercase tracking-wider bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Разгледай менюто
          </a>
          <a
            href="#about"
            className="inline-flex items-center px-7 py-3 text-sm font-medium uppercase tracking-wider border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            Научи повече
          </a>
        </div>
      </div>
    </section>
  )
}
