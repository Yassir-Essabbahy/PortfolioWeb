import { useState } from "react";
import { FileDown, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#showreels", label: "Reels" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-1"
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-pressed={theme === "light"}
            className="min-h-9 gap-1.5"
          >
            {theme === "dark" ? (
              <Sun data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Moon data-icon="inline-start" aria-hidden="true" />
            )}
            <span className="hidden sm:inline font-mono text-xs">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </Button>

          <Button
            size="sm"
            className="hidden sm:inline-flex min-h-9"
            nativeButton={false}
            render={
              <a
                href={PROFILE.cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <FileDown data-icon="inline-start" aria-hidden="true" />
            Download CV
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="min-h-11 min-w-11 md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-display">
                  <span className="flex size-7 items-center justify-center rounded-md bg-primary font-mono text-xs font-bold text-primary-foreground">
                    {PROFILE.monogram}
                  </span>
                  {PROFILE.name}
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  className="mt-4 min-h-11 w-full"
                  nativeButton={false}
                  render={
                    <a
                      href={PROFILE.cvUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                    />
                  }
                >
                  <FileDown data-icon="inline-start" aria-hidden="true" />
                  Download CV
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
