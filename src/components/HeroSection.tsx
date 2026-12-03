import {
  FileDown,
  Gamepad2,
  Github,
  Instagram,
  Linkedin,
  MapPin,
  Play,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HIGHLIGHTS, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Editorial Intro */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="secondary" className="gap-2 px-3 py-1 font-mono text-xs">
              <span
                className="size-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Available for Game Dev &amp; XR Roles
            </Badge>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {PROFILE.name}
            </h1>
            <p className="font-mono text-sm font-medium text-primary sm:text-base">
              {PROFILE.role}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-base leading-relaxed text-muted-foreground">
            {PROFILE.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              size="lg"
              className="min-h-11"
              nativeButton={false}
              render={<a href="#showreels" />}
            >
              <Play data-icon="inline-start" aria-hidden="true" />
              Watch Showreels
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="min-h-11"
              nativeButton={false}
              render={<a href="#projects" />}
            >
              <Gamepad2 data-icon="inline-start" aria-hidden="true" />
              Explore Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="min-h-11"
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
          </div>

          <div
            className="flex flex-wrap items-center gap-2 pt-1"
            role="group"
            aria-label="Developer social profiles"
          >
            <Tooltip>
              <TooltipTrigger
                render={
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
                        aria-label="LinkedIn Profile"
                      />
                    }
                  />
                }
              >
                <Linkedin aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>LinkedIn (yessir001)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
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
                        aria-label="Instagram Devlog (@thats_yessir)"
                      />
                    }
                  />
                }
              >
                <Instagram aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>Instagram Devlog (27K)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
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
                        aria-label="itch.io Games"
                      />
                    }
                  />
                }
              >
                <Gamepad2 aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>itch.io Games</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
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
                        aria-label="GitHub Repositories"
                      />
                    }
                  />
                }
              >
                <Github aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>GitHub Repositories</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Right: Studio Profile & Telemetry Card */}
        <div className="lg:col-span-5">
          <Card className="overflow-hidden border-border/80 shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4 pb-4">
              <Avatar className="size-16 border-2 border-primary/40">
                <AvatarImage
                  src={PROFILE.avatar}
                  alt={`Portrait of ${PROFILE.name}`}
                />
                <AvatarFallback className="bg-primary/15 font-display text-lg font-bold text-primary">
                  {PROFILE.monogram}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <CardTitle className="text-lg">Studio Telemetry</CardTitle>
                <CardDescription className="font-mono text-xs">
                  @thats_yessir · Unity 6 &amp; Blender
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 rounded-lg border border-border/70 bg-muted/40 p-3.5"
                >
                  <span className="font-display text-2xl font-bold text-primary">
                    {item.value}
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    {item.label}
                  </span>
                  <span className="text-xs leading-snug text-muted-foreground">
                    {item.detail}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
