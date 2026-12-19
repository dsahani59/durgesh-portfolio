"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "Email",
    label: "dsahani59@hotmail.com",
    href: "mailto:dsahani59@hotmail.com",
    icon: Mail,
  },
  {
    name: "Phone",
    label: "+91 88289 77268",
    href: "tel:+918828977268",
    icon: Phone,
  },
  {
    name: "LinkedIn",
    label: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/durgesh-sahani-860817340/",
    icon: LinkedInIcon,
    external: true,
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-border bg-surface/60 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        {/* Top CTA Strip */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Get in touch
            </p>
            <h2 className="font-heading text-2xl font-bold text-secondary sm:text-3xl">
              Let&apos;s build something reliable together.
            </h2>
            <p className="max-w-xl text-sm text-muted">
              Open to full-stack &amp; frontend software developer opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:dsahani59@hotmail.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Me
            </a>
            <a
              href="/Durgesh-Sahani-Resume.pdf"
              download="Durgesh-Sahani-Resume.pdf"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background px-5 text-sm font-semibold text-secondary transition-colors hover:border-primary/50 hover:text-primary"
            >
              Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-heading text-base font-bold text-secondary">
              Durgesh Sahani
            </p>
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} • Software Developer
            </p>
          </div>

          <nav aria-label="Social and contact links" className="flex flex-wrap items-center gap-2.5">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-secondary transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{link.name}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
}
