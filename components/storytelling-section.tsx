"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function StorytellingSection() {
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  const image2Ref = useRef<HTMLDivElement>(null);
  const image3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Section 1: Text fade in
    if (section1Ref.current && text1Ref.current) {
      const words = text1Ref.current.querySelectorAll(".word");
      
      gsap.fromTo(
        words,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section1Ref.current,
            start: "top 70%",
            end: "top 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Section 2: Image reveal with clip-path
    if (section2Ref.current && image2Ref.current && text2Ref.current) {
      gsap.fromTo(
        image2Ref.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.5,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: section2Ref.current,
            start: "top 60%",
            end: "top 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        text2Ref.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section2Ref.current,
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Section 3: Split screen animation
    if (section3Ref.current && image3Ref.current && text3Ref.current) {
      gsap.fromTo(
        text3Ref.current,
        { opacity: 0, x: -80 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section3Ref.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        image3Ref.current,
        { opacity: 0, scale: 1.1, x: 80 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section3Ref.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="bg-black/10">
      {/* Section 1: Text Fade In */}
      <section
        ref={section1Ref}
        className="flex min-h-screen items-center justify-center px-6 py-32"
      >
        <div ref={text1Ref} className="text-center">
          <p className="text-4xl font-light leading-relaxed tracking-wide text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="word inline-block">Pure.</span>{" "}
            <span className="word inline-block text-primary">Natural.</span>{" "}
            <span className="word inline-block">Sustainable.</span>
          </p>
          <p className="word mt-12 text-lg font-light text-muted-foreground sm:text-xl">
            Where every moment is a return to what matters most
          </p>
        </div>
      </section>

      {/* Section 2: Image Reveal */}
      <section
        ref={section2Ref}
        className="min-h-screen px-6 py-32 lg:px-16"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div ref={text2Ref} className="order-2 lg:order-1">
            <span className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Our Philosophy
            </span>
            <h2 className="mt-6 text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Rooted in nature,
              <br />
              <span className="font-semibold italic text-primary">
                designed for serenity
              </span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Every detail of our resort has been thoughtfully crafted to honor
              the ancient forest that surrounds us. From sustainably sourced
              materials to our zero-waste practices, we believe luxury and
              responsibility can coexist beautifully.
            </p>
            <button className="group mt-10 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:text-primary">
              Discover More
              <span className="inline-block transition-transform group-hover:translate-x-2">
                →
              </span>
            </button>
          </div>

          <div
            ref={image2Ref}
            className="relative order-1 aspect-[4/5] overflow-hidden lg:order-2 rounded-4xl border border-white/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
              alt="Luxury forest cabin"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Split Screen */}
      <section
        ref={section3Ref}
        className="min-h-screen  px-6 py-32 lg:px-0"
      >
        <div className="grid items-stretch lg:grid-cols-2">
          <div
            ref={text3Ref}
            className="flex flex-col justify-center  bg-transparent px-8 py-20 lg:px-20"
          >
            <span className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
              The Experience
            </span>
            <h2 className="mt-6 text-4xl font-light leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Awaken your
              <br />
              <span className="font-semibold italic text-primary">
                senses
              </span>
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              From dawn forest bathing sessions to twilight stargazing, every
              experience is designed to reconnect you with the natural rhythms
              of the earth. Let the forest be your guide.
            </p>
            <div className="mt-12 flex flex-wrap gap-6">
              <div className="glass rounded-lg px-6 py-4">
                <p className="text-3xl font-semibold text-primary">12</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Private Cabins
                </p>
              </div>
              <div className="glass rounded-lg px-6 py-4">
                <p className="text-3xl font-semibold text-primary">500+</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Acres of Forest
                </p>
              </div>
              <div className="glass rounded-lg px-6 py-4">
                <p className="text-3xl font-semibold text-primary">∞</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Moments of Peace
                </p>
              </div>
            </div>
          </div>

          <div
  ref={image3Ref}
  className="relative min-h-[500px] lg:min-h-0 overflow-hidden rounded-4xl"
>
  <Image
    src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80"
    alt="Sunlight through forest trees"
    fill
    className="object-cover"
  />
</div>
        </div>
      </section>
    </div>
  );
}
