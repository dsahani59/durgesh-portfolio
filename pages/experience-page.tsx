"use client";
import { useState } from "react";
import { Techaroha } from "@/assets/image";
import { Building2, ChevronDown } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

type Experience = {
  image: StaticImageData | string;
  company: string;
  role: string;
  duration: string;
  companyUrl?: string;
  contactPerson?: string;
  description: string; // short preview (mobile, collapsed)
  fullDescription: string; // complete text (mobile expanded + sm and up)
  projects?: { name: string; url: string }[];
};

const experiences: Experience[] = [
  {
    image: Techaroha,
    company: "Techaroha Solutions Private Limited",
    companyUrl: "https://techaroha.com/",
    contactPerson: "Sagar Salunkhe — Co-Founder",
    role: "Software Developer",
    duration: "Jul 2025 - Present",
    description:
      "Modernizing Carbon Plant and PlantFirstRegistry with Vite and Tailwind CSS, and building OrbitQR with React and Firebase.",
    fullDescription:
      "Modernized Carbon Plant and PlantFirstRegistry by migrating from Create React App and Material UI to Vite and Tailwind CSS, and introduced TanStack Query, TanStack Router, and reusable table components. Built OrbitQR's full-stack platform for public QR creation using React, Firebase Authentication, Firestore, Cloud Functions, and Storage, with Gemini AI integration, Razorpay subscriptions, Nodemailer, and Bitbucket CI/CD.",
    projects: [
      { name: "Carbon Plant", url: "https://carbon-plant.com/" },
      {
        name: "PlantFirstRegistry",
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

const ExperienceCard = ({ exp }: { exp: Experience }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-row gap-2 rounded-lg border border-gray-100 border-l-4 border-l-primary bg-gray-50 p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-gray-700/50 dark:bg-gray-800/50 sm:gap-4 sm:rounded-2xl sm:p-4 lg:gap-6 lg:p-6">
      {/* LEFT COLUMN: Image or Icon */}
      <div className="flex shrink-0 justify-center sm:justify-start">
        {exp.image ? (
          <Image
            src={exp.image}
            alt={exp.company}
            width={128}
            height={128}
            className="h-10 w-10 rounded-full border-2 border-primary/20 bg-white object-cover p-0.5 dark:bg-gray-900 sm:h-16 sm:w-16 sm:p-1 md:h-32 md:w-32"
            unoptimized
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary/20 bg-gray-200 dark:bg-gray-700 sm:h-16 sm:w-16 md:h-32 md:w-32">
            <Building2 className="h-6 w-6 shrink-0 text-primary sm:h-10 sm:w-10 md:h-14 md:w-14" />
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Content */}
      <div className="flex min-w-0 w-full flex-col">
        <div className="mb-1 flex flex-col items-start gap-1 sm:mb-3 sm:gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 flex-col gap-0.5 text-left sm:gap-1">
            <h2 className="text-sm font-bold leading-tight text-primary sm:text-lg md:text-xl">
              {exp.companyUrl ? (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                >
                  {exp.company}
                </a>
              ) : (
                exp.company
              )}
            </h2>
            <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 sm:text-sm md:text-base">
              {exp.role}
            </span>
            {exp.contactPerson && (
              <span className="text-xs text-gray-600 dark:text-gray-400">
                Contact: {exp.contactPerson}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <span className="inline-block shrink-0 whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary sm:px-4 sm:py-1.5 sm:text-xs md:text-sm">
              {exp.duration}
            </span>
          </div>
        </div>

        {/* Mobile: short preview, full text when expanded */}
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:hidden">
          {expanded ? exp.fullDescription : exp.description}
        </p>

        {/* sm and up: always the complete description */}
        <p className="hidden text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:block">
          {exp.fullDescription}
        </p>

        {exp.projects && (
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
            {exp.projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline-offset-2 hover:underline"
                >
                  {project.name}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Mobile-only toggle */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-1 flex w-fit items-center gap-1 text-xs font-semibold text-primary sm:hidden"
        >
          {expanded ? "Show less" : "Read more"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
};

const ExperiencePage = () => {
  return (
    <div className="flex w-full flex-col justify-center px-2 py-0 sm:px-4 sm:py-6">
      {/* Section Header */}
      <div className="mb-3 flex items-center justify-center gap-2 sm:mb-10 sm:gap-3">
        <Building2 className="h-7 w-7 shrink-0 text-primary sm:h-10 sm:w-10 md:h-12 md:w-12" />
        <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          My Experience
        </h1>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 sm:gap-4 lg:grid-cols-2 lg:gap-6">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.company} exp={exp} />
        ))}
      </div>
    </div>
  );
};

export default ExperiencePage;