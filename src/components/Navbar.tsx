import { useState } from "react";
import { FileDown, Menu, Moon, Sun } from "lucide-react";
import type { SectionId } from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface NavbarProps {
  theme: "dark" | "light";
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId) => void;
  onToggleTheme: () => void;
}

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "showreels", label: "Showreels" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar({
  theme,
  activeSection,
  onOpenSection,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onOpenSection(link.id)}
              aria-current={activeSection === link.id ? "page" : undefined}
              className={cn(
                "cursor-pointer rounded-md px-3 py-1.5 text-sm transition-colors",
                activeSection === link.id
                  ? "font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="size-9 text-muted-foreground hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </Button>

          <a
            href={PROFILE.cvUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 font-mono text-xs font-medium text-secondary-foreground transition-colors hover:bg-accent sm:inline-flex"
          >
            <FileDown className="size-3.5" aria-hidden="true" />
            CV
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-10 md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle className="font-display text-base">
                  {PROFILE.name}
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="mt-6 flex flex-col gap-1.5"
              >
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenSection(link.id);
                    }}
                    className="flex min-h-10 cursor-pointer items-center rounded-md px-3 text-left text-sm text-foreground hover:bg-accent"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href={PROFILE.cvUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex min-h-10 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground"
                >
                  <FileDown className="size-4" aria-hidden="true" />
                  Download CV
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
