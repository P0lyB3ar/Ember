"use client"

const items = [
  "Артизанално кафе",
  "Крафт коктейли",
  "Авторски десерти",
  "Жива музика",
  "Уютна атмосфера",
  "Бранч",
  "Вечерни събития",
]

export function MarqueeBanner() {
  return (
    <div className="bg-primary py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 text-sm uppercase tracking-widest text-primary-foreground font-medium"
          >
            {item}
            <span className="ml-6 text-primary-foreground/40">{"////"}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
