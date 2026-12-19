"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  items: NavItem[];
  activeSection: string;
}

export function Navbar({ items, activeSection }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  // Throttled scroll handler for progress bar + hide-on-scroll-down / show-on-scroll-up
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      setProgress(nextProgress);
      setScrolled(currentY > 24);

      if (!mobileOpen) {
        if (currentY > 100 && currentY > lastScrollY.current + 6) {
          setHidden(true);
        } else if (currentY < lastScrollY.current - 6 || currentY <= 80) {
          setHidden(false);
        }
      }

      lastScrollY.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.75 bg-transparent"
      >
        <div
          className="h-full origin-left bg-linear-to-r from-primary via-accent to-primary transition-transform duration-75 will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Sticky Glassmorphic Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-out will-change-transform ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`mx-auto flex h-18 max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            scrolled
              ? "mt-2 rounded-2xl border border-border bg-(--token-surface-elevated) shadow-lg shadow-black/5 backdrop-blur-md dark:shadow-black/30"
              : "bg-transparent"
          }`}
        >
          {/* Brand */}
          <a
            href="#section-1"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("section-1");
            }}
            className="inline-flex min-h-11 items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-secondary sm:text-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white shadow-sm">
              DS
            </span>
            <span>Durgesh Sahani</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-(--token-primary-soft) font-semibold text-primary"
                          : "text-muted hover:text-secondary"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions: Theme Toggle + Resume + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title="Toggle light/dark mode"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-secondary transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
              <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
            </button>

            <a
              href="/Durgesh-Sahani-Resume.pdf"
              download="Durgesh-Sahani-Resume.pdf"
              className="hidden min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary/90 sm:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-secondary transition-colors hover:border-primary/50 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-In Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-39 bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex h-full flex-col justify-between px-6 pb-10 pt-24"
        >
          <ul className="flex flex-col gap-2">
            {items.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  style={{ transitionDelay: mobileOpen ? `${idx * 45}ms` : "0ms" }}
                  className={`transition-all duration-300 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-13 items-center justify-between rounded-2xl px-4 font-heading text-xl font-semibold transition-colors ${
                      isActive
                        ? "bg-(--token-primary-soft) text-primary"
                        : "text-secondary hover:bg-surface"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-normal text-muted">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-3 border-t border-border pt-6">
            <a
              href="/Durgesh-Sahani-Resume.pdf"
              download="Durgesh-Sahani-Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-white shadow-md"
            >
              Download Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
