import { memo, useState } from "react";
import { ArrowUpRight, Film, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Project } from "@/data/portfolio";

interface VideoPlayerCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const VideoPlayerCard = memo(function VideoPlayerCard({
  project,
  onSelect,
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
    <div className="group flex flex-col overflow-hidden rounded-lg bg-card transition-colors hover:bg-accent/70">
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {!isLoaded && !hasError ? (
          <Skeleton className="absolute inset-0 size-full rounded-none" />
        ) : null}

        {hasError ? (
          <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
            <Film className="size-7 text-muted-foreground" aria-hidden="true" />
            <Button type="button" variant="outline" size="sm" onClick={handleRetry}>
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Retry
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
            aria-label={`${project.title} video`}
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className="size-full object-cover"
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold text-foreground">
            {project.title}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {project.tags.slice(0, 3).join(" · ")}
          </p>
        </div>
        <ArrowUpRight
          className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
          aria-hidden="true"
        />
      </button>
    </div>
  );
});
