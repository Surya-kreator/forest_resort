
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const overlay = overlayRef.current;
    const heading = headingRef.current;
    const subtitle = subtitleRef.current;
    const scrollIndicator = scrollIndicatorRef.current;

    if (!section || !overlay || !heading || !subtitle || !scrollIndicator) return;

    // 🔥 Intro animations
    gsap.fromTo(
      heading,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.3 }
    );

    gsap.fromTo(
      subtitle,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.6 }
    );

    gsap.fromTo(
      scrollIndicator,
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 1.2 }
    );

    // 🔥 Scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    tl.to(
      heading,
      {
        y: -100,
        opacity: 0,
        ease: "none",
      },
      0
    )
      .to(
        subtitle,
        {
          y: -80,
          opacity: 0,
          ease: "none",
        },
        0
      )
      .to(
        scrollIndicator,
        {
          opacity: 0,
          ease: "none",
        },
        0
      )
      .to(
        overlay,
        {
          opacity: 0.6,
          ease: "none",
        },
        0
      );

    return () => {
      tl.kill(); // ✅ only kill this timeline
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-transparent"
    >
      {/* Subtle overlay (doesn't block canvas) */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/20 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1
          ref={headingRef}
          className="text-5xl font-light tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block text-balance">Experience Nature</span>
          <span className="mt-2 block font-semibold italic text-primary">
            Differently
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-8 max-w-2xl text-lg font-light tracking-wider text-white/80 sm:text-xl"
        >
          A sanctuary where luxury meets wilderness in perfect harmony
        </p>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-white/60">
            Scroll
          </span>
          <div className="h-16 w-px bg-gradient-to-b from-white/60 to-transparent">
            <div className="h-4 w-full animate-pulse bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}