import { useEffect, useState } from "react";
import { ArrowUp, Gamepad2, Github, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-border/70 bg-card/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <p className="font-mono text-xs text-muted-foreground">
            &copy; 2026 {PROFILE.name}. Solo Game Developer.
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              nativeButton={false}
              render={
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                />
              }
            >
              <Github aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              nativeButton={false}
              render={
                <a
                  href={PROFILE.socials.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="itch.io"
                />
              }
            >
              <Gamepad2 aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              nativeButton={false}
              render={
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                />
              }
            >
              <Instagram aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              nativeButton={false}
              render={
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                />
              }
            >
              <Linkedin aria-hidden="true" />
            </Button>
          </div>
        </div>
      </footer>

      {showTop ? (
        <Button
          type="button"
          size="icon"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-30 size-11 rounded-full shadow-lg"
        >
          <ArrowUp aria-hidden="true" />
        </Button>
      ) : null}
    </>
  );
}
