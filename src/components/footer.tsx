import { IconBrandInstagram, IconBrandTiktok, IconBrandYoutube } from "@tabler/icons-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

const socials = [
  { href: "https://www.instagram.com/resh.video", label: "Instagram", Icon: IconBrandInstagram },
  { href: "https://www.tiktok.com/@resh.video", label: "TikTok", Icon: IconBrandTiktok },
  { href: "https://www.youtube.com/@reloashed9000", label: "YouTube", Icon: IconBrandYoutube },
]

export default function Footer() {
  const { t } = useTranslation()
  const linkClass = "transition-colors hover:text-foreground"

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={linkClass}>
              <Icon className="size-5" />
            </a>
          ))}
          <a
            href={`mailto:contact@resh.video?subject=${encodeURIComponent(t("footer.emailSubject"))}`}
            className={linkClass}
          >
            contact@resh.video
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link to="/privacy" className={linkClass}>{t("footer.privacyNotice")}</Link>
          <Link to="/legal" className={linkClass}>{t("footer.legalNotice")}</Link>
          <span>&copy; {new Date().getFullYear()} resh.video</span>
        </div>
      </div>
    </footer>
  )
}
