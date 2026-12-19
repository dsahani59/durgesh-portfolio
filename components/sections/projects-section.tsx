"use client";

import { ArrowUpRight, FolderKanban } from "lucide-react";
import { Reveal } from "@/components/scroll-reveal";

const projects = [
  {
    index: "01",
    title: "EchoChat",
    subtitle: "Personal Full-Stack Project",
    description:
      "Built a real-time messaging app for private and broadcast conversations using React, TypeScript, Socket.IO, Node.js, Express, and MongoDB. Implemented JWT authentication, OTP verification, and profile management with production-ready REST APIs.",
    tags: ["React", "TypeScript", "Socket.IO", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/dsahani59/Echo-Chat",
    cta: "View on GitHub",
  },
  {
    index: "02",
    title: "OrbitQR",
    subtitle: "Techaroha Solutions • Production Platform",
    description:
      "Built OrbitQR's full-stack platform for public QR creation using React, Firebase Authentication, Firestore, Cloud Functions, and Storage, with Gemini AI integration, Razorpay subscriptions, Nodemailer, and Bitbucket CI/CD.",
    tags: ["React", "Firebase", "Gemini AI", "Razorpay", "Cloud Functions"],
    link: "https://orbitqr.com/",
    cta: "Visit Live Site",
  },
  {
    index: "03",
    title: "Carbon Plant",
    subtitle: "Techaroha Solutions • Platform Modernization",
    description:
      "Modernized Carbon Plant by migrating from Create React App and Material UI to Vite and Tailwind CSS, introducing TanStack Query, TanStack Router, and reusable table components for a faster, maintainable frontend.",
    tags: ["Vite", "React", "Tailwind CSS", "TanStack Query", "TanStack Router"],
    link: "https://carbon-plant.com/",
    cta: "Visit Live Site",
  },
  {
    index: "04",
    title: "Plant First Registry",
    subtitle: "Techaroha Solutions • Platform Modernization",
    description:
      "Modernized Plant First Registry by migrating from Create React App and Material UI to Vite and Tailwind CSS, and introduced TanStack Query, TanStack Router, and reusable table components.",
    tags: ["Vite", "React", "Tailwind CSS", "TanStack Query", "TanStack Router"],
    link: "https://planetfirstregistry.com/",
    cta: "Visit Live Site",
  },
];

export function ProjectsSection() {
  return (
    <section
      id="section-5"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <Reveal>
        <div className="mb-12 flex flex-col gap-3 sm:mb-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--token-primary-soft) px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
            Selected Work
          </span>
          <h2
            id="projects-heading"
            style={{ fontSize: "var(--text-h2)" }}
            className="font-heading font-bold text-secondary"
          >
            My Projects
          </h2>
        </div>
      </Reveal>

      {/* Sticky Stacked Cards on md+, clean vertical stack on mobile */}
      <div className="space-y-6 md:space-y-8">
        {projects.map((project, idx) => (
          <div
            key={project.title}
            style={{ top: `${88 + idx * 20}px` }}
            className="md:sticky"
          >
            <Reveal delay={idx * 70}>
              <article className="interactive-card rounded-3xl border border-border bg-surface p-6 shadow-md transition-colors hover:border-primary/45 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-xs font-bold tracking-widest text-primary">
                        {project.index}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {project.subtitle}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-secondary sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.cta}: ${project.title}`}
                    className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 text-xs font-semibold text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:text-sm"
                  >
                    {project.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-(--token-primary-soft) px-3 py-1 text-xs font-semibold text-primary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
