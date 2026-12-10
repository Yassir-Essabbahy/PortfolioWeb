import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { GamesSection } from "@/components/GamesSection";
import { HeroSection, type SectionId } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { OfflineBanner } from "@/components/OfflineBanner";
import { PS2Starfield } from "@/components/ps2/PS2Starfield";
import { SkillsSection } from "@/components/SkillsSection";
import { SystemsSection } from "@/components/SystemsSection";
import { PROJECTS, type Project } from "@/data/portfolio";

const ProjectDetailModal = lazy(
  () => import("@/components/ProjectDetailModal")
);

function getInitialTheme(): "dark" | "light" {
  if (typeof document !== "undefined") {
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  }
  return "dark";
}

function getInitialProjectFromUrl(): Project | null {
  if (typeof window === "undefined") return null;
  const id = new URLSearchParams(window.location.search).get("project");
  if (!id) return null;
  return PROJECTS.find((p) => p.id === id) ?? null;
}

function getInitialSectionFromUrl(): SectionId | null {
  if (typeof window === "undefined") return null;
  const s = new URLSearchParams(window.location.search).get("section");
  if (s === "games" || s === "systems" || s === "about" || s === "contact") {
    return s;
  }
  if (s === "projects") return "games";
  if (s === "showreels") return "systems";
  if (s === "skills") return "about";
  return null;
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme);
  const [activeSection, setActiveSection] = useState<SectionId | null>(
    getInitialSectionFromUrl
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    getInitialProjectFromUrl
  );
  const pagePanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    root.dataset.theme = theme;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "dark" ? "#000000" : "#f4f7fc"
      );
    }
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleOpenSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("section", section);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API restrictions
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pagePanelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("project", project.id);
      window.history.pushState({ projectId: project.id }, "", url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("project")) {
        url.searchParams.delete("project");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history API restrictions
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(getInitialProjectFromUrl());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ErrorBoundary>
      <TooltipProvider>
        <div className="relative min-h-screen bg-background text-foreground">
          <PS2Starfield />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            Skip to main content
          </a>

          <Navbar
            theme={theme}
            activeSection={activeSection}
            onOpenSection={handleOpenSection}
            onToggleTheme={toggleTheme}
          />
          <OfflineBanner />

          <main id="main-content" className="relative z-10">
            <HeroSection
              activeSection={activeSection}
              onOpenSection={handleOpenSection}
              onSelectProject={handleSelectProject}
              isModalOpen={Boolean(selectedProject)}
            />

            {activeSection ? (
              <div
                ref={pagePanelRef}
                id="opened-page"
                className="min-h-[65vh] bg-transparent"
              >
                {activeSection === "games" ? (
                  <GamesSection onSelectProject={handleSelectProject} />
                ) : null}
                {activeSection === "systems" ? (
                  <SystemsSection onSelectProject={handleSelectProject} />
                ) : null}
                {activeSection === "about" ? (
                  <>
                    <AboutSection onOpenContact={() => handleOpenSection("contact")} />
                    <SkillsSection />
                    <ExperienceSection />
                  </>
                ) : null}
                {activeSection === "contact" ? <ContactSection /> : null}
                <Footer />
              </div>
            ) : null}
          </main>

          <Suspense fallback={null}>
            <ProjectDetailModal
              project={selectedProject}
              onClose={handleCloseModal}
            />
          </Suspense>

          <Toaster theme={theme} richColors position="bottom-right" />
        </div>
      </TooltipProvider>
    </ErrorBoundary>
  );
}
