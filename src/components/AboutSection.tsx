import { FileDown, Mail, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HIGHLIGHTS, PROFILE } from "@/data/portfolio";

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 sm:pt-16 sm:pb-8"
    >
      <h2
        id="about-heading"
        className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        About
      </h2>

      <Card className="border-0 bg-card shadow-none">
        <CardContent className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 lg:max-w-3xl">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar className="size-16 border border-primary/40">
                <AvatarImage src={PROFILE.avatar} alt={PROFILE.name} />
                <AvatarFallback>{PROFILE.monogram}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {PROFILE.name}
                </h3>
                <p className="text-sm font-medium text-primary">
                  {PROFILE.role}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
              {PROFILE.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="font-mono text-xs text-foreground/85">
              {PROFILE.availability}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-col">
            <Button
              type="button"
              size="sm"
              onClick={onOpenContact}
              className="min-h-10"
            >
              <Mail data-icon="inline-start" aria-hidden="true" />
              Get in Touch
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="min-h-10"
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
        </CardContent>
      </Card>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((metric) => (
          <Card key={metric.label} className="border-0 bg-card shadow-none">
            <CardContent className="flex flex-col gap-1.5 p-5">
              <span className="font-display text-2xl font-bold tracking-tight text-primary">
                {metric.value}
              </span>
              <span className="font-display text-sm font-semibold text-foreground">
                {metric.label}
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
