"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "coffee", label: "Кафе" },
  { id: "cocktails", label: "Коктейли" },
  { id: "food", label: "Храна" },
]

const menuItems: Record<string, { name: string; description: string; price: string }[]> = {
  coffee: [
    { name: "Еспресо", description: "Класическо еспресо от специализирани зърна", price: "1.80" },
    { name: "Капучино", description: "Двойно еспресо с кадифена млечна пяна", price: "2.50" },
    { name: "Flat White", description: "Нежно микро-пенено мляко с двойно еспресо", price: "2.80" },
    { name: "Pour Over", description: "Ръчно приготвено филтърно кафе от сезонна селекция", price: "3.00" },
    { name: "Матча лате", description: "Японска церемониална матча с овесено мляко", price: "3.30" },
    { name: "Кафе тоник", description: "Студено еспресо с тоник вода и лимон", price: "3.00" },
    { name: "Виенско кафе", description: "Еспресо с домашно приготвен шлаг", price: "2.80" },
    { name: "Айс лате", description: "Двойно еспресо с лед и прясно мляко", price: "2.80" },
  ],
  cocktails: [
    { name: "Espresso Martini", description: "Водка, кафе ликьор и пресно еспресо", price: "7.00" },
    { name: "Old Fashioned", description: "Бърбън, ангостура битер и портокалова кора", price: "8.00" },
    { name: "Aperol Spritz", description: "Aperol, просеко и газирана вода", price: "6.00" },
    { name: "Negroni", description: "Джин, кампари и сладък вермут", price: "7.50" },
    { name: "Mojito", description: "Бял ром, мента, лайм и тръстикова захар", price: "6.50" },
    { name: "Whiskey Sour", description: "Бърбън, пресен лимонов сок и захарен сироп", price: "7.00" },
    { name: "Ember Special", description: "Авторски коктейл с мезкал, димен сироп и грейпфрут", price: "9.00" },
    { name: "Gin & Tonic", description: "Крафт джин с подбран тоник и ботаникали", price: "6.50" },
  ],
  food: [
    { name: "Авокадо тост", description: "Чукано авокадо, чери домати и поширано яйце", price: "6.00" },
    { name: "Круасан с шунка", description: "Пухкав маслен круасан с прошуто и каскавал", price: "4.50" },
    { name: "Брускети микс", description: "Три брускети с различни топинги от сезона", price: "7.00" },
    { name: "Чийзкейк", description: "Домашен Ню Йорк чийзкейк с горски плодове", price: "4.00" },
    { name: "Тирамису", description: "Класическо тирамису с маскарпоне и еспресо", price: "4.50" },
    { name: "Мецо плато", description: "Селекция от мезета, сирена и хрупкав хляб", price: "11.00" },
    { name: "Салата Цезар", description: "Ромейн, пармезан, крутони и домашен дресинг", price: "6.50" },
    { name: "Панини Капрезе", description: "Моцарела, домати, босилек и песто", price: "5.50" },
  ],
}

export function MenuSection() {
  const [active, setActive] = useState("coffee")

  return (
    <section id="menu" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">
            Меню
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-card-foreground leading-tight text-balance">
            Нашите предложения
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
            От внимателно приготвено кафе до авторски коктейли и вкусни
            хапки, всичко е направено с грижа.
          </p>
        </div>

        {/* Category tabs */}
        <div className="mt-12 flex justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                "px-6 py-2.5 text-sm uppercase tracking-wider rounded-lg font-medium transition-colors duration-300",
                active === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-0">
          {menuItems[active].map((item) => (
            <div
              key={item.name}
              className="flex items-baseline justify-between py-5 border-b border-border"
            >
              <div className="pr-4">
                <h3 className="font-medium text-card-foreground">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <span className="flex-shrink-0 text-primary font-semibold tabular-nums">
                {item.price} {"EUR"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
