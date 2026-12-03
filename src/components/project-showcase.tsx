import type { Project } from "@/types/project.ts"

export default function ProjectCard({ title, category, videoSrc }: Project) {
  return (
    <article className="flex min-w-0 flex-col gap-3">
      <video
        controls
        playsInline
        preload="metadata"
        className="aspect-video w-full rounded-lg bg-black object-contain"
        src={videoSrc}
      />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="truncate font-medium">{title}</h2>
        <p className="shrink-0 text-sm text-muted-foreground">{category}</p>
      </div>
    </article>
  )
}
