export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#home" className="font-serif text-2xl tracking-wide text-primary">
            Ember
          </a>
          <nav>
            <ul className="flex flex-wrap justify-center gap-6">
              {["Начало", "За нас", "Меню", "Галерия", "Контакти"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link === "Начало" ? "home" : link === "За нас" ? "about" : link === "Меню" ? "menu" : link === "Галерия" ? "gallery" : "contact"}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
          <p className="text-sm text-muted-foreground">
            {"© 2026 Ember. Всички права запазени."}
          </p>
        </div>
      </div>
    </footer>
  )
}
