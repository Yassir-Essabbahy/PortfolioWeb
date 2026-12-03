import { memo, useState } from "react";
import { ArrowRight, ImageOff, Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <Card
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="@container group flex cursor-pointer flex-col overflow-hidden border-border/80 transition-all hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {!imgLoaded && !imgError ? (
          <Skeleton className="absolute inset-0 size-full rounded-none" />
        ) : null}

        {imgError ? (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="size-6" aria-hidden="true" />
            <span className="font-mono text-xs">Preview unavailable</span>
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

        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {project.isNew ? (
            <Badge className="font-mono text-[10px] uppercase shadow-sm">
              New
            </Badge>
          ) : null}
          {project.featured && !project.isNew ? (
            <Badge variant="secondary" className="gap-1 font-mono text-[10px] shadow-sm">
              <Star className="size-3 text-primary" aria-hidden="true" />
              Featured
            </Badge>
          ) : null}
        </div>

        {project.video ? (
          <Badge
            variant="secondary"
            className="absolute right-2.5 bottom-2.5 gap-1 font-mono text-[10px] shadow-sm"
          >
            <Play className="size-3 text-primary" aria-hidden="true" />
            Video Reel
          </Badge>
        ) : null}
      </div>

      <CardHeader className="gap-1.5 pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug @sm:text-lg">
            {project.title}
          </CardTitle>
          <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {project.year}
          </span>
        </div>
        <CardDescription className="line-clamp-2 text-xs leading-relaxed @sm:text-sm">
          {project.summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-1.5 pb-3">
        {project.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="outline" className="font-mono text-[10px]">
            {tag}
          </Badge>
        ))}
      </CardContent>

      <CardFooter className="mt-auto border-t border-border/50 pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
          Inspect Project
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </CardFooter>
    </Card>
  );
});
