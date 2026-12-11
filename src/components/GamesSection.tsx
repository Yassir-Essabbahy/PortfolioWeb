import { useDeferredValue, useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PROJECTS, type Project } from "@/data/portfolio";

interface GamesSectionProps {
  onSelectProject: (project: Project) => void;
}

export function GamesSection({ onSelectProject }: GamesSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());

  const allGames = useMemo(
    () => PROJECTS.filter((project) => project.category === "game"),
    []
  );

  const filteredGames = useMemo(() => {
    if (!deferredQuery) return allGames;
    return allGames.filter((project) => {
      const haystack = [project.title, project.summary, ...project.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(deferredQuery);
    });
  }, [allGames, deferredQuery]);

  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="games-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Games
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {allGames.length} playable titles across PC, Roblox, WebGL, and mobile.
          </p>
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search games..."
            aria-label="Search games"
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

      {filteredGames.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-12 text-center">
          <p className="text-sm text-muted-foreground">No matching games.</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSearchQuery("")}
          >
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Reset
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((project) => (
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
