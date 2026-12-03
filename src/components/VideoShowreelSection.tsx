import { useMemo } from "react";
import { Clapperboard } from "lucide-react";
import { VideoPlayerCard } from "@/components/VideoPlayerCard";
import { PROJECTS, type Project } from "@/data/portfolio";

interface VideoShowreelSectionProps {
  onSelectProject: (project: Project) => void;
}

export function VideoShowreelSection({
  onSelectProject,
}: VideoShowreelSectionProps) {
  const { primaryReels, secondaryReels } = useMemo(() => {
    const withVideo = PROJECTS.filter((p) => Boolean(p.video));
    return {
      primaryReels: withVideo.filter((p) => p.isNew),
      secondaryReels: withVideo.filter((p) => !p.isNew),
    };
  }, []);

  return (
    <section
      id="showreels"
      aria-labelledby="showreels-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <Clapperboard className="size-4" aria-hidden="true" />
          01 // Interactive Video Showreels
        </div>
        <h2 id="showreels-heading" className="text-3xl font-bold sm:text-4xl">
          Featured Engine Reels
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Real-time Unity 6, AR Foundation, spatial UI, and Blender workflows captured directly from the editor and target builds.
        </p>
      </div>

      {/* Primary Bento Row: 2 New Showcase Videos */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {primaryReels.map((project) => (
          <VideoPlayerCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            featured
          />
        ))}
      </div>

      {/* Secondary Row: Existing Driving & 3D Reels */}
      {secondaryReels.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryReels.map((project) => (
            <VideoPlayerCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
