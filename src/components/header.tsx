import { Link, NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import LanguageSwitcher from "@/components/language-switcher.tsx"

const links = [
  { to: "/projects", key: "header.projects" },
  { to: "/services", key: "header.services" },
  { to: "/about", key: "header.about" },
  { to: "/contact", key: "header.contact" },
]

export default function Header() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link to="/" aria-label="resh.video – Home">
          <img className="h-9 sm:h-10" src="/resh-logo-dark.svg" alt="resh.video" />
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `transition-colors hover:text-foreground ${isActive ? "text-foreground" : "text-muted-foreground"}`
                }
              >
                {t(link.key)}
              </NavLink>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
