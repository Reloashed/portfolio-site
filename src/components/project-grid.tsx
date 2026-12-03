import ProjectCard from "@/components/project-showcase.tsx"
import type { Project } from "@/types/project.ts"

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.videoSrc} {...project} />
      ))}
    </div>
  )
}
