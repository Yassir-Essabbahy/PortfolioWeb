import { Award, Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16"
    >
      <h2
        id="experience-heading"
        className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Experience &amp; Education
      </h2>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Work Experience */}
        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Briefcase className="size-5 text-primary" aria-hidden="true" />
            Work Experience
          </h3>
          <div className="flex flex-col gap-4">
            {EXPERIENCE.map((item) => (
              <Card key={item.id} className="border-0 bg-card shadow-none">
                <CardHeader className="gap-1 pb-2">
                  <span className="font-mono text-xs text-primary">{item.date}</span>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <p className="text-xs font-medium text-muted-foreground">
                    {item.company}
                  </p>
                </CardHeader>
                {item.bullets ? (
                  <CardContent>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      {item.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                ) : null}
              </Card>
            ))}
          </div>
        </div>

        {/* Education & Academic Projects */}
        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
            <GraduationCap className="size-5 text-primary" aria-hidden="true" />
            Education &amp; Projects
          </h3>
          <div className="flex flex-col gap-4">
            {EDUCATION.map((item) => (
              <Card key={item.id} className="border-0 bg-card shadow-none">
                <CardHeader className="gap-1 pb-2">
                  <span className="font-mono text-xs text-primary">{item.date}</span>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <p className="text-xs font-medium text-muted-foreground">
                    {item.company}
                  </p>
                </CardHeader>
                {item.description || item.projectBox ? (
                  <CardContent className="flex flex-col gap-3">
                    {item.description ? (
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    ) : null}
                    {item.projectBox ? (
                      <div className="flex flex-col gap-2 rounded-lg bg-muted/60 p-3.5">
                        <Badge variant="outline" className="w-fit font-mono text-[10px]">
                          {item.projectBox.badge}
                        </Badge>
                        <h4 className="font-display text-sm font-semibold">
                          {item.projectBox.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {item.projectBox.description}
                        </p>
                        <a
                          href={item.projectBox.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                        >
                          {item.projectBox.linkLabel}
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </CardContent>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Card className="mt-8 border-0 bg-card shadow-none">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="size-4 text-primary" aria-hidden="true" />
            Professional Certifications
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {CERTIFICATIONS.map((cert) => (
            <Badge key={cert} variant="outline" className="font-mono text-xs">
              {cert}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
