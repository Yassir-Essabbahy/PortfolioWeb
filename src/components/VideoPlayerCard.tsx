import { memo, useState } from "react";
import { ArrowUpRight, Film, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

interface VideoPlayerCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  featured?: boolean;
}

export const VideoPlayerCard = memo(function VideoPlayerCard({
  project,
  onSelect,
  featured = false,
}: VideoPlayerCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const handleRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    setRetryKey((k) => k + 1);
  };

  return (
    <Card
      className={cn(
        "flex flex-col overflow-hidden border-border/80 transition-colors hover:border-primary/40",
        featured ? "bg-card" : "bg-card/80"
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {!isLoaded && !hasError ? (
          <Skeleton className="absolute inset-0 size-full rounded-none" />
        ) : null}

        {hasError ? (
          <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
            <Film className="size-8 text-muted-foreground" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-foreground">
                Video stream could not be loaded
              </p>
              <p className="text-xs text-muted-foreground">
                Check your connection or retry loading the reel.
              </p>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={handleRetry}>
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Retry Video
            </Button>
          </div>
        ) : (
          <video
            key={retryKey}
            src={project.video ?? undefined}
            poster={project.thumbnail}
            controls
            playsInline
            preload="metadata"
            aria-label={`${project.title} video showcase`}
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className="size-full object-cover"
          />
        )}
      </div>

      <CardHeader className="gap-2 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {project.isNew ? (
              <Badge className="font-mono text-[11px] uppercase">New</Badge>
            ) : null}
            <Badge variant="secondary" className="font-mono text-[11px]">
              {project.category === "vrar"
                ? "AR / XR"
                : project.category === "system"
                  ? "Gameplay System"
                  : "3D Art"}
            </Badge>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm">
          {project.summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-1.5 pb-4">
        {project.tags.slice(0, 4).map((tag) => (
          <Badge key={tag} variant="outline" className="font-mono text-[11px]">
            {tag}
          </Badge>
        ))}
      </CardContent>

      <CardFooter className="mt-auto border-t border-border/60 pt-4">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onSelect(project)}
          className="min-h-9 w-full justify-between"
        >
          <span>Inspect Case Study</span>
          <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
});
