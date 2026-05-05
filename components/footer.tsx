"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current || !contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="bg-black/20 px-6 py-24 lg:px-16"
    >
      <div ref={contentRef} className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid gap-16 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-semibold tracking-wider text-foreground">
              VERDANT<span className="font-light italic text-primary">haven</span>
            </h2>
            <p className="mt-6 max-w-sm text-black leading-relaxed">
              A sanctuary nestled in ancient woodlands, where every moment is an
              invitation to reconnect with nature and yourself.
            </p>
            <div className="mt-8 flex gap-4">
              {["Instagram", "Pinterest", "Facebook"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="glass rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Explore
              </h3>
              <ul className="mt-6 space-y-4">
                {["Our Story", "Accommodations", "Experiences", "Gallery"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-black transition-colors hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Visit
              </h3>
              <ul className="mt-6 space-y-4">
                {["Getting Here", "Dining", "Spa & Wellness", "Events"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-black transition-colors hover:text-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Contact
            </h3>
            <div className="mt-6 space-y-4">
              <p className="text-black">
                Ancient Forest Road
                <br />
                Verdant Valley, VR 12345
              </p>
              <p className="text-black">
                <a
                  href="tel:+1234567890"
                  className="transition-colors hover:text-foreground"
                >
                  +1 (234) 567-890
                </a>
              </p>
              <p className="text-black">
                <a
                  href="mailto:hello@verdanthaven.com"
                  className="transition-colors hover:text-foreground"
                >
                  hello@verdanthaven.com
                </a>
              </p>
            </div>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] text-primary-foreground transition-transform hover:scale-105"
            >
              Reserve Your Escape
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-white">
            © 2026 Verdant Haven. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
