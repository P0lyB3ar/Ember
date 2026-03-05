import Image from "next/image"
import { Coffee, Wine, Clock } from "lucide-react"

const features = [
  {
    icon: Coffee,
    title: "Артизанално кафе",
    description:
      "Внимателно подбрани зърна от най-добрите микро-производители, изпечени до съвършенство.",
  },
  {
    icon: Wine,
    title: "Крафт коктейли",
    description:
      "Авторски напитки, създадени от нашите миксолози с пресни съставки и въображение.",
  },
  {
    icon: Clock,
    title: "От сутрин до вечер",
    description:
      "Кафе сутрин, бизнес обяд на обед, коктейли вечер - ние сме тук за вас.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="Бариста приготвя кафе"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">
              За нас
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight text-balance">
              Където кафето среща културата
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Ember е повече от кафене и бар. Това е пространство за срещи,
              творчество и удоволствие. Създадохме го с идеята, че всеки
              заслужава място, където да се чувства като у дома, докато
              опитва нещо изключително.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Нашият екип от бариста и миксолози работи с внимание към
              детайла, за да ви предложи неповторимо преживяване - от
              перфектното еспресо до авторските коктейли, вдъхновени от
              сезоните.
            </p>

            <div className="mt-12 grid gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/15">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
