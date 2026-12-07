import { useMemo } from "react";
import { VideoPlayerCard } from "@/components/VideoPlayerCard";
import { PROJECTS, type Project } from "@/data/portfolio";

interface VideoShowreelSectionProps {
  onSelectProject: (project: Project) => void;
}

export function VideoShowreelSection({
  onSelectProject,
}: VideoShowreelSectionProps) {
  const reels = useMemo(() => PROJECTS.filter((p) => Boolean(p.video)), []);

  return (
    <section
      id="showreels"
      aria-labelledby="showreels-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2
          id="showreels-heading"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Showreels
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {reels.map((project) => (
          <VideoPlayerCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
