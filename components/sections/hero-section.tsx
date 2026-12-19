"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { Person } from "@/assets/image";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [bioExpanded, setBioExpanded] = useState(false);

  // Lightweight rAF-throttled parallax on desktop
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (prefersReduced || !isDesktop) return;

    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      // Cap parallax to first 700px of scroll
      setParallaxY(Math.min(y, 700));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="section-1"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient parallax background orbs */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxY * 0.14}px, 0)` }}
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl will-change-transform sm:h-120 sm:w-120"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxY * -0.1}px, 0)` }}
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl will-change-transform sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 sm:px-6 md:flex-row md:gap-12 lg:gap-16 lg:px-8">
        {/* Avatar with subtle parallax */}
        <div
          style={{ transform: `translate3d(0, ${parallaxY * 0.06}px, 0)` }}
          className="relative shrink-0 will-change-transform"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-linear-to-tr from-primary/40 via-accent/30 to-primary/20 blur-md"
          />
          <Image
            src={Person}
            alt="Durgesh Sahani"
            priority
            unoptimized
            className="relative h-40 w-40 rounded-full border-2 border-primary/60 object-cover shadow-xl sm:h-52 sm:w-52 md:h-72 md:w-72 lg:h-80 lg:w-80"
          />
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>Software Developer • 2 Years Experience</span>
          </div>

          <h1
            style={{ fontSize: "var(--text-hero)" }}
            className="font-heading font-bold leading-[1.08] tracking-tight text-secondary"
          >
            Hello,{" "}
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              I&apos;m Durgesh Sahani
            </span>
          </h1>

          <p className="mt-3 text-base font-medium text-secondary sm:text-lg">
            A Developer who believes in{" "}
            <span className="font-semibold text-primary">
              clean code &amp; smart solutions.
            </span>
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Software Developer with two years of experience building scalable,
            responsive web applications and user-focused digital products.
            Proficient in JavaScript, TypeScript, React, Next.js, Node.js, and
            Express, with practical experience designing RESTful APIs,
            integrating third-party services, and working with MongoDB, Redis,
            and Firebase.
          </p>

          {bioExpanded && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Skilled in creating accessible interfaces with Tailwind CSS,
              Bootstrap, and modern component libraries, while applying sound
              practices for performance, maintainability, and cross-device
              compatibility. Experienced in developing real-time features using
              WebSockets, implementing authentication and payment integrations,
              and connecting applications to cloud services. Comfortable working
              across the full software development lifecycle, from understanding
              requirements and building features to troubleshooting,
              optimization, and deployment. Familiar with Git, Docker, and CI/CD
              workflows, and able to collaborate effectively while taking
              ownership of assigned work. A strong problem solver with a
              foundation in data structures and algorithms, committed to writing
              clean code, learning new technologies, and delivering reliable
              software that addresses practical user and business needs.
            </p>
          )}

          <button
            type="button"
            onClick={() => setBioExpanded((prev) => !prev)}
            aria-expanded={bioExpanded}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {bioExpanded ? "Show less" : "Read full bio"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                bioExpanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("section-5")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="/Durgesh-Sahani-Resume.pdf"
              download="Durgesh-Sahani-Resume.pdf"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-secondary transition-colors hover:border-primary/50 hover:text-primary"
            >
              Download Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo("section-2")}
        aria-label="Scroll to Education section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-primary md:flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </button>
    </section>
  );
}
