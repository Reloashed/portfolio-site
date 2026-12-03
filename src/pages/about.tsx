import { useTranslation } from "react-i18next"
import PageTitle from "@/components/page-title.tsx"

export default function About() {
  const { t } = useTranslation()

  return (
    <section className="max-w-2xl">
      <PageTitle>{t("header.about")}</PageTitle>
      <div className="flex flex-col gap-4 text-lg leading-8 text-muted-foreground">
        <p>{t("about.description")}</p>
        <p>{t("about.focus")}</p>
      </div>
    </section>
  )
}
