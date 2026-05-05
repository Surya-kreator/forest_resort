"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Accommodations", href: "#accommodations" },
  { label: "Dining", href: "#dining" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 px-6 py-6 transition-all duration-500 lg:px-12",
          isScrolled ? "glass-dark py-4" : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="text-2xl font-semibold tracking-wider text-white transition-colors hover:text-primary"
          >
            VERDANT<span className="font-light italic text-primary">haven</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group relative text-sm font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Book Button */}
          <a
            href="#contact"
            className="hidden rounded-full border border-white/30 px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-primary hover:bg-primary hover:text-accent-foreground lg:block"
          >
            Book Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "h-px w-6 bg-white transition-all duration-300",
                isMenuOpen && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-white transition-all duration-300",
                isMenuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-px w-6 bg-white transition-all duration-300",
                isMenuOpen && "-translate-y-2 -rotate-45"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center bg-background transition-all duration-500 lg:hidden",
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, index) => (
            <li
              key={link.label}
              style={{
                transitionDelay: isMenuOpen ? `${index * 100}ms` : "0ms",
              }}
              className={cn(
                "transition-all duration-500",
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              )}
            >
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-light tracking-wider text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={() => setIsMenuOpen(false)}
          className={cn(
            "mt-12 rounded-full border border-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary transition-all duration-500 hover:bg-primary hover:text-accent-foreground",
            isMenuOpen
              ? "translate-y-0 opacity-100 delay-500"
              : "translate-y-4 opacity-0"
          )}
        >
          Book Your Stay
        </a>
      </div>
    </>
  );
}
