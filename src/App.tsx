import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ContactSection } from "@/components/ContactSection";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { OfflineBanner } from "@/components/OfflineBanner";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { VideoShowreelSection } from "@/components/VideoShowreelSection";
import type { Project } from "@/data/portfolio";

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

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <ErrorBoundary>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            Skip to main content
          </a>

          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <OfflineBanner />

          <main id="main-content">
            <HeroSection />
            <VideoShowreelSection onSelectProject={setSelectedProject} />
            <ProjectsSection onSelectProject={setSelectedProject} />
            <SkillsSection />
            <ExperienceSection />
            <ContactSection />
          </main>

          <Footer />

          <Suspense fallback={null}>
            <ProjectDetailModal
              project={selectedProject}
              onClose={handleCloseModal}
            />
          </Suspense>

          <Toaster richColors position="bottom-right" />
        </div>
      </TooltipProvider>
    </ErrorBoundary>
  );
}
