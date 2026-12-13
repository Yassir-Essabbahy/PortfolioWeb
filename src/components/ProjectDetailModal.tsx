import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import type { Project, ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

interface Slide {
  type: "video" | "image";
  src: string;
  poster?: string;
  label?: string;
}

function formatCategory(cat: ProjectCategory): string {
  switch (cat) {
    case "game":
      return "Game";
    case "system":
      return "Gameplay System";
    case "3d":
      return "3D Art";
    case "vrar":
      return "VR & AR";
  }
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const slides = useMemo<Slide[]>(() => {
    if (!project) return [];
    const list: Slide[] = [];
    if (project.videos && project.videos.length > 0) {
      for (const vid of project.videos) {
        list.push({
          type: "video",
          src: vid.src,
          poster: vid.poster ?? project.thumbnail,
          label: vid.label,
        });
      }
    } else if (project.video) {
      list.push({
        type: "video",
        src: project.video,
        poster: project.thumbnail,
      });
    }
    for (const img of project.images) {
      list.push({ type: "image", src: img });
    }
    if (list.length === 0 && project.thumbnail) {
      list.push({ type: "image", src: project.thumbnail });
    }
    return list;
  }, [project]);

  useEffect(() => {
    setSlideIndex(0);
    setMediaLoaded(false);
    setMediaError(false);
  }, [project?.id]);

  useEffect(() => {
    setMediaLoaded(false);
    setMediaError(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [slideIndex]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (slides.length <= 1) return;
      if (e.key === "ArrowRight") {
        setSlideIndex((i) => (i + 1) % slides.length);
      } else if (e.key === "ArrowLeft") {
        setSlideIndex((i) => (i - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, slides.length]);

  const currentSlide = slides[slideIndex];

  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) {
          videoRef.current?.pause();
          onClose();
        }
      }}
    >
      <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl sm:max-w-4xl overflow-y-auto p-0">
        {project ? (
          <div className="flex flex-col">
            {/* Media Carousel */}
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
              {!mediaLoaded && !mediaError ? (
                <Skeleton className="absolute inset-0 size-full rounded-none" />
              ) : null}

              {mediaError ? (
                <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <Film className="size-8 text-muted-foreground" aria-hidden="true" />
                  <p className="text-sm text-muted-foreground">
                    Media failed to load.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setMediaError(false);
                      setMediaLoaded(false);
                      setRetryKey((k) => k + 1);
                    }}
                  >
                    <RotateCcw data-icon="inline-start" aria-hidden="true" />
                    Retry
                  </Button>
                </div>
              ) : currentSlide?.type === "video" ? (
                <video
                  ref={videoRef}
                  key={`${project.id}-video-${slideIndex}-${retryKey}`}
                  src={currentSlide.src}
                  poster={currentSlide.poster}
                  controls
                  autoPlay
                  playsInline
                  loop
                  preload="metadata"
                  aria-label={`${project.title} ${currentSlide.label ?? "video reel"}`}
                  onLoadedData={() => setMediaLoaded(true)}
                  onError={() => setMediaError(true)}
                  className="size-full object-contain bg-black"
                />
              ) : currentSlide ? (
                <img
                  key={`${project.id}-img-${slideIndex}-${retryKey}`}
                  src={currentSlide.src}
                  alt={`${project.title} screenshot ${slideIndex + 1}`}
                  onLoad={() => setMediaLoaded(true)}
                  onError={() => setMediaError(true)}
                  className="size-full object-contain bg-black/90"
                />
              ) : null}

              {slides.length > 1 ? (
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    onClick={() =>
                      setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous slide"
                    className="absolute top-1/2 left-3 size-10 -translate-y-1/2 rounded-full opacity-90 shadow-md"
                  >
                    <ChevronLeft aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
                    aria-label="Next slide"
                    className="absolute top-1/2 right-3 size-10 -translate-y-1/2 rounded-full opacity-90 shadow-md"
                  >
                    <ChevronRight aria-hidden="true" />
                  </Button>
                  <div className="absolute right-3 bottom-3 rounded-md bg-background/85 px-2.5 py-1 font-mono text-xs text-foreground backdrop-blur-sm">
                    {slideIndex + 1} / {slides.length}
                  </div>
                </>
              ) : null}
            </div>

            {/* Thumbnail Strip */}
            {slides.length > 1 ? (
              <div className="flex gap-2 overflow-x-auto border-b border-border/70 bg-muted/30 px-6 py-3">
                {slides.map((slide, idx) => (
                  <button
                    key={`${slide.src}-${idx}`}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={cn(
                      "relative h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all",
                      idx === slideIndex
                        ? "border-primary ring-2 ring-primary/30"
                        : "border-transparent opacity-65 hover:opacity-100"
                    )}
                  >
                    <img
                      src={slide.type === "video" ? slide.poster : slide.src}
                      alt=""
                      className="size-full object-cover"
                    />
                    {slide.type === "video" ? (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/45 px-1 text-center font-mono text-[9px] font-bold leading-tight text-white">
                        {slide.label ?? "VIDEO"}
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}

            {/* Project Details */}
            <div className="flex flex-col gap-5 p-6">
              <DialogHeader className="gap-2 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="font-mono text-xs">
                    {formatCategory(project.category)}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <DialogTitle className="text-2xl font-bold">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  {project.summary}
                </DialogDescription>
              </DialogHeader>

              <Separator />

              {project.role || project.engine || project.status ? (
                <div className="grid grid-cols-1 gap-3 rounded-lg bg-muted/50 p-3.5 sm:grid-cols-3">
                  {project.role ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Role
                      </span>
                      <span className="text-xs font-medium text-foreground">
                        {project.role}
                      </span>
                    </div>
                  ) : null}
                  {project.engine ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Engine / Stack
                      </span>
                      <span className="text-xs font-medium text-foreground">
                        {project.engine}
                      </span>
                    </div>
                  ) : null}
                  {project.status ? (
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Status
                      </span>
                      <span className="text-xs font-medium text-primary">
                        {project.status}
                      </span>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {project.description}
                </p>
              </div>

              {project.features.length > 0 ? (
                <div className="flex flex-col gap-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    Key Highlights
                  </h4>
                  <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                    {project.features.slice(0, 4).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="font-mono text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {project.links.length > 0 ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.links.map((link) => (
                    <Button
                      key={link.url}
                      variant={link.isPrimary ? "default" : "secondary"}
                      size="sm"
                      className="min-h-10"
                      nativeButton={false}
                      render={
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      {link.label}
                      <ExternalLink data-icon="inline-end" aria-hidden="true" />
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
