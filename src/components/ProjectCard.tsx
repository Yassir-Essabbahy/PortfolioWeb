import { memo, useState } from "react";
import { ImageOff } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard = memo(function ProjectCard({
  project,
  onSelect,
}: ProjectCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-lg bg-card text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {!imgLoaded && !imgError ? (
          <Skeleton className="absolute inset-0 size-full rounded-none" />
        ) : null}

        {imgError ? (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-5" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}

        {project.badge ? (
          <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-background/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-foreground backdrop-blur-sm">
            {project.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-1 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate font-display text-base font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {project.year}
          </span>
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>
    </button>
  );
});
