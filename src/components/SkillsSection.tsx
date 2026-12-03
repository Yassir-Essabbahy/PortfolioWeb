import { Box, Code2, Cpu, Gamepad2, Glasses } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

function renderGroupIcon(icon: SkillGroup["icon"]) {
  switch (icon) {
    case "gamepad":
      return <Gamepad2 className="size-5 text-primary" aria-hidden="true" />;
    case "xr":
      return <Glasses className="size-5 text-primary" aria-hidden="true" />;
    case "cube":
      return <Box className="size-5 text-primary" aria-hidden="true" />;
    case "code":
      return <Code2 className="size-5 text-primary" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="content-auto mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <Cpu className="size-4" aria-hidden="true" />
          03 // Capabilities
        </div>
        <h2 id="skills-heading" className="text-3xl font-bold sm:text-4xl">
          Technical Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <Card key={group.id} className="border-border/80">
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                {renderGroupIcon(group.icon)}
              </div>
              <CardTitle className="text-lg">{group.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="font-mono text-xs">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
