import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { CASE_TEXTURES_BY_PROJECT } from "@/components/ps2/caseTextures";
import { PROFILE, PROJECTS, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const PS2LauncherCanvas = lazy(() =>
  import("@/components/ps2/PS2LauncherCanvas").then((m) => ({
    default: m.PS2LauncherCanvas,
  }))
);

export type SectionId = "games" | "systems" | "about" | "contact";

interface HeroSectionProps {
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId) => void;
  onSelectProject: (project: Project) => void;
  isModalOpen: boolean;
}

const MENU_ITEMS: { id: SectionId; label: string }[] = [
  { id: "games", label: "Games" },
  { id: "systems", label: "Systems" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const SHOWCASE_ORDER = [
  "unholy-fog",
  "as-a-kid",
  "level-212",
  "finger-luck",
  "pharmacy-night-shift",
  "recording-0217",
  "ar-car-showroom",
  "system-spatial-inventory",
];

export function HeroSection({
  activeSection,
  onOpenSection,
  onSelectProject,
  isModalOpen,
}: HeroSectionProps) {
  const showcaseItems = useMemo(() => {
    const list: Project[] = [];
    for (const id of SHOWCASE_ORDER) {
      const found = PROJECTS.find((p) => p.id === id);
      if (found) list.push(found);
    }
    return list.length > 0 ? list : PROJECTS.slice(0, 4);
  }, []);

  const [itemIndex, setItemIndex] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const activeItem = showcaseItems[itemIndex] ?? PROJECTS[0];
  const isCase = Boolean(CASE_TEXTURES_BY_PROJECT[activeItem.id]);

  const cycleItem = useCallback(
    (delta: number) => {
      setItemIndex(
        (prev) => (prev + delta + showcaseItems.length) % showcaseItems.length
      );
    },
    [showcaseItems.length]
  );

  // Sync highlighted menu item when opened from navbar
  useEffect(() => {
    if (!activeSection) return;
    const idx = MENU_ITEMS.findIndex((m) => m.id === activeSection);
    if (idx !== -1) setFocusedIndex(idx);
  }, [activeSection]);

  // Keyboard navigation: ↑/↓ chooses title, Enter opens page below, ←/→ switches 3D case/disc
  useEffect(() => {
    if (isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        cycleItem(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        cycleItem(-1);
      } else if (e.key === "ArrowDown" && window.scrollY < 260) {
        e.preventDefault();
        setFocusedIndex((i) => (i + 1) % MENU_ITEMS.length);
      } else if (e.key === "ArrowUp" && window.scrollY < 260) {
        e.preventDefault();
        setFocusedIndex((i) => (i - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
      } else if (e.key === "Enter" && tag === "BODY" && window.scrollY < 260) {
        e.preventDefault();
        const item = MENU_ITEMS[focusedIndex];
        if (item) onOpenSection(item.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycleItem, focusedIndex, isModalOpen, onOpenSection]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="flex min-h-[600px] h-[calc(100vh-3.5rem)] max-h-[900px] w-full items-center overflow-x-clip bg-transparent text-foreground"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-6 py-6 lg:grid-cols-12 lg:gap-8">
        {/* LEFT: CLEAN LEFT-ALIGNED PS2 MENU TITLES */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-4 lg:items-start lg:text-left">
          <div className="mb-7 flex flex-col items-center gap-1.5 lg:items-start">
            <h1
              id="hero-heading"
              className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-foreground/90"
            >
              {PROFILE.name}
            </h1>
            <p className="font-mono text-[11px] tracking-wide text-muted-foreground">
              {PROFILE.role}
            </p>
          </div>

          <nav
            aria-label="Main menu"
            className="flex flex-col items-center gap-4 lg:items-start"
          >
            {MENU_ITEMS.map((item, idx) => {
              const isSelected = activeSection === item.id;
              const isFocused = idx === focusedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setFocusedIndex(idx)}
                  onFocus={() => setFocusedIndex(idx)}
                  onClick={() => {
                    setFocusedIndex(idx);
                    onOpenSection(item.id);
                  }}
                  aria-expanded={isSelected}
                  className={cn(
                    "relative cursor-pointer whitespace-nowrap px-4 py-1 font-display text-2xl font-semibold tracking-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-4xl lg:pl-4 lg:pr-2",
                    isSelected
                      ? "text-foreground"
                      : isFocused
                        ? "text-foreground/95"
                        : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-full transition-opacity duration-150",
                      isSelected
                        ? "bg-primary opacity-100"
                        : isFocused
                          ? "bg-primary/65 opacity-100"
                          : "opacity-0"
                    )}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* RIGHT: BIG HERO 3D GAME CASE / DISC STAGE */}
        <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-8">
          <div className="h-[360px] w-full sm:h-[460px] lg:h-[600px]">
            <Suspense fallback={null}>
              <PS2LauncherCanvas project={activeItem} />
            </Suspense>
          </div>

          {/* PlayStation-style L1 / R1 Disc & Case Switcher */}
          <div className="mt-2 flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => cycleItem(-1)}
                aria-label={`Previous ${isCase ? "game case" : "disc"}`}
                className="flex h-7 min-w-11 cursor-pointer items-center justify-center rounded-t-md rounded-b-sm bg-secondary px-2.5 font-mono text-[11px] font-semibold tracking-wider text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                L1
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(activeItem)}
                className="group flex cursor-pointer items-center gap-2.5 px-2 py-1 text-sm font-medium tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-5 items-center justify-center rounded-full bg-secondary font-mono text-[11px] font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  ✕
                </span>
                <span className="font-display text-base font-medium">
                  {activeItem.title}
                </span>
              </button>

              <button
                type="button"
                onClick={() => cycleItem(1)}
                aria-label={`Next ${isCase ? "game case" : "disc"}`}
                className="flex h-7 min-w-11 cursor-pointer items-center justify-center rounded-t-md rounded-b-sm bg-secondary px-2.5 font-mono text-[11px] font-semibold tracking-wider text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                R1
              </button>
            </div>

            {/* Clean PlayStation Slot Pips */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Select 3D showcase item"
            >
              {showcaseItems.map((item, idx) => {
                const active = idx === itemIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={item.title}
                    onClick={() => setItemIndex(idx)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "w-6 bg-primary"
                        : "w-1.5 bg-muted-foreground/35 hover:bg-muted-foreground/70"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
