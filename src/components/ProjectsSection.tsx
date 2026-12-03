import { useDeferredValue, useMemo, useState } from "react";
import { Film, FolderGit2, RotateCcw, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<FilterValue>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [videosOnly, setVideosOnly] = useState(false);

  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: PROJECTS.length,
      game: 0,
      system: 0,
      "3d": 0,
      vrar: 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (videosOnly && !project.video) return false;
      if (deferredQuery) {
        const haystack = [
          project.title,
          project.summary,
          project.description,
          ...project.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(deferredQuery)) return false;
      }
      return true;
    });
  }, [category, deferredQuery, videosOnly]);

  const resetFilters = () => {
    setCategory("all");
    setSearchQuery("");
    setVideosOnly(false);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="content-auto mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <FolderGit2 className="size-4" aria-hidden="true" />
          02 // Complete Archive
        </div>
        <h2 id="projects-heading" className="text-3xl font-bold sm:text-4xl">
          All Projects &amp; Systems
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Filter across indie games, gameplay systems, 3D modeling reels, and AR/XR prototypes.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-8 flex flex-col gap-4 rounded-xl border border-border/80 bg-card/60 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <ToggleGroup
            value={[category]}
            onValueChange={(vals) => {
              if (vals[0]) setCategory(vals[0] as FilterValue);
            }}
            aria-label="Filter projects by category"
            className="flex flex-wrap justify-start gap-1.5"
          >
            <ToggleGroupItem value="all" size="sm" className="font-mono text-xs">
              All ({counts.all})
            </ToggleGroupItem>
            <ToggleGroupItem value="game" size="sm" className="font-mono text-xs">
              Games ({counts.game})
            </ToggleGroupItem>
            <ToggleGroupItem value="system" size="sm" className="font-mono text-xs">
              Systems ({counts.system})
            </ToggleGroupItem>
            <ToggleGroupItem value="vrar" size="sm" className="font-mono text-xs">
              VR &amp; AR ({counts.vrar})
            </ToggleGroupItem>
            <ToggleGroupItem value="3d" size="sm" className="font-mono text-xs">
              3D Art ({counts["3d"]})
            </ToggleGroupItem>
          </ToggleGroup>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Unity, Darija, AR..."
                aria-label="Search projects"
                className="pl-9 pr-8"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <Toggle
              pressed={videosOnly}
              onPressedChange={setVideosOnly}
              variant="outline"
              size="sm"
              aria-label="Show only projects with video reels"
              className="gap-1.5 font-mono text-xs"
            >
              <Film className="size-3.5" aria-hidden="true" />
              Videos only
            </Toggle>
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <Card className="mx-auto max-w-lg border-dashed text-center">
          <CardHeader>
            <CardTitle className="text-lg">No matching projects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No projects matched your current filter
              {deferredQuery ? ` for "${searchQuery.trim()}"` : ""}. Reset filters to view all {PROJECTS.length} projects.
            </p>
          </CardContent>
          <CardFooter className="justify-center">
            <Button type="button" variant="secondary" onClick={resetFilters}>
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              Reset all filters
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}
