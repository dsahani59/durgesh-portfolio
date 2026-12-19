"use client";

import { useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import { Reveal } from "@/components/scroll-reveal";

type SkillGroup = {
  id: number;
  category: string;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  {
    id: 1,
    category: "Programming Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "C++", "C", "HTML5", "CSS"],
  },
  {
    id: 2,
    category: "Frontend Frameworks & Libraries",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Postman",
      "Bootstrap 5",
      "Material UI",
      "Shadcn",
      "TanStack Query",
      "TanStack Router",
    ],
  },
  {
    id: 3,
    category: "Backend Technology",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Design",
      "WebSockets",
      "Webhooks",
      "Redis",
      "Cron Jobs",
    ],
  },
  {
    id: 4,
    category: "Databases & Cloud",
    skills: [
      "MongoDB",
      "MySQL",
      "Cloud Firestore",
      "Firebase Storage",
      "Cloud Functions",
      "App Hosting",
    ],
  },
  {
    id: 5,
    category: "Version Control",
    skills: ["Git", "GitHub", "BitBucket", "GitLab"],
  },
];

const rowOneSkills = [
  ...skillGroups[0].skills,
  ...skillGroups[1].skills,
];
const rowTwoSkills = [
  ...skillGroups[2].skills,
  ...skillGroups[3].skills,
  ...skillGroups[4].skills,
];

function SkillCard({
  group,
  index,
  className = "",
}: {
  group: SkillGroup;
  index: number;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const previewCount = 4;
  const hasMore = group.skills.length > previewCount;
  const visibleMobile = expanded
    ? group.skills
    : group.skills.slice(0, previewCount);

  return (
    <Reveal delay={index * 70} className={className}>
      <article className="interactive-card flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--token-primary-soft) font-heading text-sm font-bold text-primary">
            0{group.id}
          </span>
          <h3
            style={{ fontSize: "var(--text-h3)" }}
            className="font-heading font-bold text-secondary"
          >
            {group.category}
          </h3>
        </div>

        {/* Mobile pills (collapsible) */}
        <div className="flex flex-wrap gap-2 sm:hidden">
          {visibleMobile.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-secondary"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Tablet/Desktop pills (always full) */}
        <div className="hidden flex-wrap gap-2 sm:flex">
          {group.skills.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-primary/40 hover:text-primary sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-3 inline-flex min-h-11 w-fit items-center gap-1 text-xs font-semibold text-primary sm:hidden"
          >
            {expanded
              ? "Show less"
              : `+${group.skills.length - previewCount} more`}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        )}
      </article>
    </Reveal>
  );
}

export function SkillsSection() {
  return (
    <section
      id="section-4"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <Reveal>
        <div className="mb-10 flex flex-col gap-3 sm:mb-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--token-primary-soft) px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Toolbox
          </span>
          <h2
            id="skills-heading"
            style={{ fontSize: "var(--text-h2)" }}
            className="font-heading font-bold text-secondary"
          >
            My Technical Skills
          </h2>
        </div>
      </Reveal>

      {/* Dual-direction Marquee Rows */}
      <div
        aria-hidden="true"
        className="marquee-track relative mb-12 space-y-3 overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex w-max animate-marquee-left gap-3">
          {[...rowOneSkills, ...rowOneSkills].map((skill, i) => (
            <span
              key={`r1-${i}`}
              className="whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-secondary shadow-xs sm:text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="flex w-max animate-marquee-right gap-3">
          {[...rowTwoSkills, ...rowTwoSkills].map((skill, i) => (
            <span
              key={`r2-${i}`}
              className="whitespace-nowrap rounded-full border border-primary/25 bg-(--token-primary-soft) px-4 py-2 text-xs font-semibold text-primary sm:text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Categorized Bento Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <SkillCard
            key={group.id}
            group={group}
            index={index}
            className={
              index === skillGroups.length - 1 && skillGroups.length % 2 !== 0
                ? "lg:col-span-2"
                : ""
            }
          />
        ))}
      </div>
    </section>
  );
}
