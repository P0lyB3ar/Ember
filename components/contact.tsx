import { MapPin, Phone, Mail, Clock } from "lucide-react"

const info = [
  {
    icon: MapPin,
    label: "Адрес",
    value: "ул. Витоша 42, София 1000",
  },
  {
    icon: Phone,
    label: "Телефон",
    value: "+359 2 987 6543",
  },
  {
    icon: Mail,
    label: "Имейл",
    value: "hello@ember.bg",
  },
]

const hours = [
  { day: "Понеделник - Петък", time: "07:30 - 00:00" },
  { day: "Събота", time: "09:00 - 01:00" },
  { day: "Неделя", time: "09:00 - 23:00" },
]

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">
            Контакти
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-card-foreground leading-tight text-balance">
            Очакваме ви
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Елате и се насладете на топлата атмосфера на Ember.
            За резервации, моля свържете се с нас.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Info column */}
          <div>
            <div className="grid gap-8">
              {info.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/15">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="mt-0.5 text-card-foreground font-medium">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-medium text-card-foreground">
                  Работно време
                </h3>
              </div>
              <div className="grid gap-3">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between py-3 border-b border-border"
                  >
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="text-card-foreground font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative rounded-xl overflow-hidden bg-secondary aspect-[4/3] md:aspect-auto flex items-center justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2932.5554742470977!2d23.319130576562797!3d42.69299601265127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa856a7a6e8c3d%3A0x5c32f44e6b18d7b0!2sul.%20%22Vitosha%22%2C%20Sofia%2C%20Bulgaria!5e0!3m2!1sbg!2sbg!4v1709000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Карта на Ember кафене"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
