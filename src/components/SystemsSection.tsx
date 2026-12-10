import { useDeferredValue, useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { VideoPlayerCard } from "@/components/VideoPlayerCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PROJECTS, type Project } from "@/data/portfolio";

interface SystemsSectionProps {
  onSelectProject: (project: Project) => void;
}

type SystemFilter = "all" | "system" | "vrar" | "3d";

export function SystemsSection({ onSelectProject }: SystemsSectionProps) {
  const [category, setCategory] = useState<SystemFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  const allSystems = useMemo(
    () => PROJECTS.filter((project) => project.category !== "game"),
    []
  );

  const filteredItems = useMemo(() => {
    return allSystems.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (deferredQuery) {
        const haystack = [project.title, project.summary, ...project.tags]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(deferredQuery)) return false;
      }
      return true;
    });
  }, [allSystems, category, deferredQuery]);

  const videoDemos = useMemo(
    () => filteredItems.filter((project) => Boolean(project.video)),
    [filteredItems]
  );

  const technicalPrototypes = useMemo(
    () => filteredItems.filter((project) => !project.video),
    [filteredItems]
  );

  const resetFilters = () => {
    setCategory("all");
    setSearchQuery("");
  };

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="systems-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Systems
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Gameplay architecture, XR/AR showcases, shaders, and 3D technical reels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ToggleGroup
            value={[category]}
            onValueChange={(vals) => {
              if (vals[0]) setCategory(vals[0] as SystemFilter);
            }}
            aria-label="Filter systems by category"
            className="flex flex-wrap gap-1"
          >
            <ToggleGroupItem value="all" size="sm" className="text-xs">
              All
            </ToggleGroupItem>
            <ToggleGroupItem value="system" size="sm" className="text-xs">
              Gameplay
            </ToggleGroupItem>
            <ToggleGroupItem value="vrar" size="sm" className="text-xs">
              AR / VR
            </ToggleGroupItem>
            <ToggleGroupItem value="3d" size="sm" className="text-xs">
              3D
            </ToggleGroupItem>
          </ToggleGroup>

          <div className="relative w-full sm:w-48">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search systems..."
              aria-label="Search systems"
              className="h-8 pr-7 pl-8 text-xs"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-12 text-center">
          <p className="text-sm text-muted-foreground">No matching systems.</p>
          <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Reset
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {videoDemos.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Video Demos
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {videoDemos.map((project) => (
                  <VideoPlayerCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {technicalPrototypes.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Gameplay Prototypes &amp; Architecture
              </h3>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {technicalPrototypes.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
