"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const amenities = [
  {
    title: "Forest Spa",
    description:
      "Rejuvenate with treatments using locally foraged botanicals and ancient forest wisdom.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
  },
  {
    title: "Farm-to-Table",
    description:
      "Savor seasonal cuisine crafted from our organic gardens and local partnerships.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  },
  {
    title: "Guided Trails",
    description:
      "Explore hidden pathways with our expert naturalists and forest guardians.",
    image:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&q=80",
  },
  {
    title: "Meditation Grove",
    description:
      "Find stillness in our sacred grove, designed for deep reflection and mindfulness.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
];

export function GlassCardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll(".glass-card");

    // Heading animation
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Cards staggered animation
    gsap.fromTo(
      cards,
      { opacity: 0, y: 80, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-black/10  px-6 py-32 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div ref={headingRef} className="mb-20 text-center">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Amenities
          </span>
          <h2 className="mt-6 text-4xl font-light text-foreground sm:text-5xl lg:text-6xl">
            Curated for
            <span className="ml-3 font-semibold italic text-primary">
              tranquility
            </span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="glass-card group relative overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-2"
            >
              {/* Card Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={amenity.image}
                  alt={amenity.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Glass Content */}
              <div className="glass-dark absolute inset-x-4 bottom-4 rounded-xl p-5">
                <h3 className="text-xl font-semibold text-white">
                  {amenity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {amenity.description}
                </p>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 border-2 border-transparent rounded-2xl transition-colors duration-300 group-hover:border-primary/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
