import { useDeferredValue, useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<FilterValue>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (deferredQuery) {
        const haystack = [
          project.title,
          project.summary,
          ...project.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(deferredQuery)) return false;
      }
      return true;
    });
  }, [category, deferredQuery]);

  const resetFilters = () => {
    setCategory("all");
    setSearchQuery("");
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="projects-heading"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Projects
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <ToggleGroup
            value={[category]}
            onValueChange={(vals) => {
              if (vals[0]) setCategory(vals[0] as FilterValue);
            }}
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1"
          >
            <ToggleGroupItem value="all" size="sm" className="text-xs">
              All
            </ToggleGroupItem>
            <ToggleGroupItem value="game" size="sm" className="text-xs">
              Games
            </ToggleGroupItem>
            <ToggleGroupItem value="system" size="sm" className="text-xs">
              Systems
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
              placeholder="Search..."
              aria-label="Search projects"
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

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-12 text-center">
          <p className="text-sm text-muted-foreground">No matching projects.</p>
          <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Reset
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
