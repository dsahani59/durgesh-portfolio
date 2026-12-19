"use client";

import Image from "next/image";
import { ExternalLink, GraduationCap } from "lucide-react";
import { college, dbatu } from "@/assets/image";
import { Reveal } from "@/components/scroll-reveal";

const educationDetails = [
  {
    image: dbatu,
    degree: "Bachelor of Technology in Information Technology (B.Tech IT)",
    institution:
      "Dr. Babasaheb Ambedkar Technological University, Lonere, Maharashtra",
    url: "https://dbatu.ac.in/",
    passout: "2024",
    description:
      "Completed a Bachelor of Technology in Information Technology, building a foundation in software engineering, data structures, web technologies, and database management. The program strengthened my understanding of computing concepts and their application. Through projects and coursework, I developed analytical problem-solving skills and prepared to apply technology to software development challenges.",
  },
  {
    image: college,
    degree: "Higher Secondary Certificate (HSC)",
    institution:
      "Jnan Vikas Mandal Mehta College, Airoli, Mumbai, Maharashtra",
    url: "https://www.jnanvikasmandal.com/",
    passout: "2018",
    description:
      "Completed Higher Secondary Certificate in the Science stream, studying Physics, Mathematics, and Computer Science. This education strengthened quantitative reasoning, logical thinking, and ability to approach technical problems methodically. It provided a foundation for pursuing Information Technology at university and helped develop the curiosity and discipline needed for learning in computing.",
  },
  {
    image: "",
    degree: "Secondary School Certificate (SSC)",
    institution: "DnyanGanga Secondary School, Kalwa, Thane, Maharashtra",
    passout: "2016",
    description:
      "Completed secondary education with a foundation across Mathematics and General Sciences. Developed core study habits, curiosity, and an interest in analytical problem-solving. This stage helped build the academic discipline and fundamental knowledge that supported later studies in science and information technology, while encouraging consistent learning and preparation for higher education.",
  },
];

export function EducationSection() {
  return (
    <section
      id="section-2"
      aria-labelledby="education-heading"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <Reveal>
        <div className="mb-12 flex flex-col gap-3 sm:mb-14">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-(--token-primary-soft) px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            Academic Background
          </span>
          <h2
            id="education-heading"
            style={{ fontSize: "var(--text-h2)" }}
            className="font-heading font-bold text-secondary"
          >
            Education
          </h2>
        </div>
      </Reveal>

      {/* Scroll-revealed Timeline */}
      <div className="relative space-y-6 pl-6 before:absolute before:bottom-4 before:left-2.25 before:top-4 before:w-0.5 before:bg-linear-to-b before:from-primary before:via-primary/40 before:to-transparent sm:space-y-8 sm:pl-10 sm:before:left-3.25">
        {educationDetails.map((edu, index) => (
          <Reveal key={edu.institution} delay={index * 90}>
            <article className="interactive-card relative rounded-2xl border border-border bg-surface p-5 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-7">
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background sm:-left-[35px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                {/* Logo / Icon */}
                <div className="shrink-0">
                  {edu.image ? (
                    <Image
                      src={edu.image}
                      alt={edu.institution}
                      width={72}
                      height={72}
                      unoptimized
                      className="h-14 w-14 rounded-2xl border border-border bg-white object-cover p-1 sm:h-18 sm:w-18"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-(--token-primary-soft) sm:h-18 sm:w-18">
                      <GraduationCap
                        className="h-7 w-7 text-primary sm:h-8 sm:w-8"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      style={{ fontSize: "var(--text-h3)" }}
                      className="font-heading font-bold text-secondary"
                    >
                      {edu.degree}
                    </h3>
                    <span className="rounded-full bg-(--token-primary-soft) px-3 py-1 text-xs font-semibold text-primary">
                      {edu.passout}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-primary sm:text-base">
                    {edu.url ? (
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <span>{edu.institution}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      edu.institution
                    )}
                  </p>

                  <p className="text-sm leading-relaxed text-muted">
                    {edu.description}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
