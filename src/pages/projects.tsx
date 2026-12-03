import { useTranslation } from "react-i18next"
import PageTitle from "@/components/page-title.tsx"
import ProjectGrid from "@/components/project-grid.tsx"
import type { Project } from "@/types/project.ts"

export default function Projects() {
  const { t } = useTranslation()
  const projects = t("projects", { returnObjects: true }) as Project[]

  return (
    <section>
      <PageTitle>{t("header.projects")}</PageTitle>
      <ProjectGrid projects={projects} />
    </section>
  )
}
