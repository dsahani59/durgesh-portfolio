"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, Building2, ChevronDown } from "lucide-react";
import { Techaroha } from "@/assets/image";
import { Reveal } from "@/components/scroll-reveal";

type Experience = {
  image: StaticImageData | string;
  company: string;
  role: string;
  duration: string;
  companyUrl?: string;
  contactPerson?: string;
  contactUrl?: string;
  description: string;
  fullDescription: string;
  projects?: { name: string; url: string }[];
};

const experiences: Experience[] = [
  {
    image: Techaroha,
    company: "Techaroha Solutions Private Limited",
    companyUrl: "https://techaroha.com/",
    contactPerson: "Sagar Salunkhe — Co-Founder",
    contactUrl: "https://www.linkedin.com/in/supersagar/",
    role: "Software Developer",
    duration: "Jul 2025 - Present",
    description:
      "Modernizing Carbon Plant and Plant First Registry with Vite and Tailwind CSS, and building OrbitQR with React and Firebase.",
    fullDescription:
      "Modernized Carbon Plant and Plant First Registry by migrating from Create React App and Material UI to Vite and Tailwind CSS, and introduced TanStack Query, TanStack Router, and reusable table components. Built OrbitQR's full-stack platform for public QR creation using React, Firebase Authentication, Firestore, Cloud Functions, and Storage, with Gemini AI integration, Razorpay subscriptions, Nodemailer, and Bitbucket CI/CD.",
    projects: [
      { name: "Carbon Plant", url: "https://carbon-plant.com/" },
      {
        name: "Plant First Registry",
        url: "https://planetfirstregistry.com/",
      },
      { name: "OrbitQR", url: "https://orbitqr.com/" },
    ],
  },
  {
    image: "",
    company: "MakeMyIndia Private Limited",
    contactPerson: "Gurudeepak Salve — Co-Founder",
    role: "Full-Stack Developer",
    duration: "Jan 2025 - Jun 2025",
    description:
      "Built a tourism booking platform with React, Bootstrap, Node.js, Express, MongoDB, and third-party APIs.",
    fullDescription:
      "Built a MERN-stack tourism platform, developing responsive interfaces, REST APIs, and ticket, bus, and hotel booking workflows. Integrated external APIs and optimized performance for a smooth experience across devices. Contributed across frontend and backend development, collaborating with the team to deliver dependable booking features and improve the user experience.",
  },
];

function ExperienceItem({ exp, index }: { exp: Experience; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal delay={index * 110}>
      <article className="interactive-card relative rounded-2xl border border-border bg-surface p-5 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-7">
        {/* Timeline node */}
        <span
          aria-hidden="true"
          className="absolute -left-[23px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background sm:-left-[35px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </span>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          <div className="shrink-0">
            {exp.image ? (
              <Image
                src={exp.image}
                alt={exp.company}
                width={72}
                height={72}
                unoptimized
                className="h-14 w-14 rounded-2xl border border-border bg-white object-cover p-1 sm:h-18 sm:w-18"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-(--token-primary-soft) sm:h-18 sm:w-18">
                <Building2
                  className="h-7 w-7 text-primary sm:h-8 sm:w-8"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3
                  style={{ fontSize: "var(--text-h3)" }}
                  className="font-heading font-bold text-secondary"
                >
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-primary hover:underline"
                    >
                      <span>{exp.company}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    exp.company
                  )}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-primary sm:text-base">
                  {exp.role}
                </p>
                {exp.contactPerson && (
                  <p className="mt-0.5 text-xs text-muted">
                    Contact:{" "}
                    {exp.contactUrl ? (
                      <a
                        href={exp.contactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-primary hover:underline"
                      >
                        <span>{exp.contactPerson}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      exp.contactPerson
                    )}
                  </p>
                )}
              </div>

              <span className="shrink-0 rounded-full bg-(--token-primary-soft) px-3 py-1 text-xs font-semibold text-primary">
                {exp.duration}
              </span>
            </div>

            {/* Mobile: collapsible preview; Desktop: full text */}
            <p className="mt-3 text-sm leading-relaxed text-muted sm:hidden">
              {expanded ? exp.fullDescription : exp.description}
            </p>
            <p className="mt-3 hidden text-sm leading-relaxed text-muted sm:block sm:text-base">
              {exp.fullDescription}
            </p>

            {exp.projects && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {exp.projects.map((project) => (
                  <li key={project.name}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-secondary transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {project.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mt-2 inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-primary sm:hidden"
            >
              {expanded ? "Show less" : "Read more"}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="section-3"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <Reveal>
        <div className="mb-12 flex flex-col gap-3 sm:mb-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--token-primary-soft) px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            Career Journey
          </span>
          <h2
            id="experience-heading"
            style={{ fontSize: "var(--text-h2)" }}
            className="font-heading font-bold text-secondary"
          >
            My Experience
          </h2>
        </div>
      </Reveal>

      <div className="relative space-y-6 pl-6 before:absolute before:bottom-4 before:left-2.25 before:top-4 before:w-0.5 before:bg-linear-to-b before:from-primary before:via-primary/40 before:to-transparent sm:space-y-8 sm:pl-10 sm:before:left-3.25">
        {experiences.map((exp, index) => (
          <ExperienceItem key={exp.company} exp={exp} index={index} />
        ))}
      </div>
    </section>
  );
}
