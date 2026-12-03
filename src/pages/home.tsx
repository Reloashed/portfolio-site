import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"
import { IconArrowRight } from "@tabler/icons-react"
import { Button } from "@/components/ui/button.tsx"
import ProjectGrid from "@/components/project-grid.tsx"
import { ServiceList, type Service } from "@/pages/services.tsx"
import type { Project } from "@/types/project.ts"

function SectionHeader({ title, linkTo, linkLabel }: { title: string; linkTo?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {linkTo && (
        <Link to={linkTo} className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
          {linkLabel} <IconArrowRight className="size-4" />
        </Link>
      )}
    </div>
  )
}

export default function Home() {
  const { t } = useTranslation()
  const projects = t("projects", { returnObjects: true }) as Project[]
  const services = t("services", { returnObjects: true }) as Service[]

  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      <section className="flex flex-col gap-6">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="aspect-video max-h-[70vh] w-full rounded-lg bg-black object-cover"
          src="https://media.resh.video/arosa_classic_car_26_drift.mov"
        />
        <p className="max-w-2xl text-xl text-muted-foreground sm:text-2xl">{t("home.tagline")}</p>
      </section>

      <section>
        <SectionHeader title={t("home.selected")} linkTo="/projects" linkLabel={t("home.viewAll")} />
        <ProjectGrid projects={projects.slice(0, 2)} />
      </section>

      <section>
        <SectionHeader title={t("header.services")} />
        <ServiceList services={services} />
      </section>

      <section className="flex flex-col items-start gap-4 rounded-lg border p-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-medium">{t("home.cta")}</p>
        <Button nativeButton={false} render={<Link to="/contact" />}>
          {t("home.ctaButton")} <IconArrowRight />
        </Button>
      </section>
    </div>
  )
}
