"use client";

import Image from "next/image";
import { Person } from "@/assets/image";

export default function Home() {
  return (
    <section className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-2 px-3 py-2 sm:gap-4 sm:px-4 md:flex-row md:gap-12 md:py-0 lg:gap-16">
      <Image
        src={Person}
        alt="Durgesh Sahani"
        loading="eager"
        unoptimized
        className="h-38 w-32 shrink-0 rounded-full border-4 border-primary object-cover shadow-lg transition-transform duration-300 hover:scale-105 md:h-80 md:w-80"
      />

      <div className="flex w-full max-w-4xl min-w-0 flex-col items-center text-center md:items-start md:text-left space-y-2">
        <h1 className="text-xl">
          Hello,
          <b className="block font-bold text-primary text-3xl">
            I&apos;m Durgesh Sahani
          </b>
        </h1>

        <p className="text-sm leading-5">
          A Developer who believes in{" "}
          <b className="text-primary">clean code & smart solutions.</b>
        </p>

        <h2 className="text-lg font-bold">I’m a Software Developer.</h2>

        <p className="text-sm leading-5 text-secondary/80">
          Software Developer with two years of experience building scalable,
          responsive web applications and user-focused digital products.
          Proficient in JavaScript, TypeScript, React, Next.js, Node.js, and
          Express, with practical experience designing RESTful APIs, integrating
          third-party services, and working with MongoDB, Redis, and Firebase.
          Skilled in creating accessible interfaces with Tailwind CSS,
          Bootstrap, and modern component libraries, while applying sound
          practices for performance, maintainability, and cross-device
          compatibility. Experienced in developing real-time features using
          WebSockets, implementing authentication and payment integrations, and
          connecting applications to cloud services. Comfortable working across
          the full software development lifecycle, from understanding
          requirements and building features to troubleshooting, optimization,
          and deployment. Familiar with Git, Docker, and CI/CD workflows, and
          able to collaborate effectively while taking ownership of assigned
          work. A strong problem solver with a foundation in data structures
          and algorithms, committed to writing clean code, learning new
          technologies, and delivering reliable software that addresses
          practical user and business needs.
        </p>
      </div>
    </section>
  );
}