import { Badge } from "@/components/ui/badge";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <h2
        id="skills-heading"
        className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Skills
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-3 rounded-lg bg-card p-5"
          >
            <h3 className="font-display text-base font-semibold text-foreground">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="font-mono text-xs font-normal"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
