"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 376; // ⚠️ keep this optimized (150–220 ideal)

const currentFrame = (index: number) =>
  `/frames/frame_${String(index + 1).padStart(4, "0")}.jpg`;

export default function FrameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const images: HTMLImageElement[] = [];
    const frameState = { frame: 0 };

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    // Draw image properly (cover fit)
    const render = () => {
      const img = images[Math.round(frameState.frame)];
      if (!img) return;

      const canvasRatio = canvas.width / canvas.height;
      const imageRatio = img.width / img.height;

      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (imageRatio > canvasRatio) {
        drawHeight = canvas.height;
        drawWidth = drawHeight * imageRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      } else {
        drawWidth = canvas.width;
        drawHeight = drawWidth / imageRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Preload images
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    images[0].onload = () => {
      resizeCanvas();
      render();
    };

    // Scroll animation (GLOBAL)
    const tween = gsap.to(frameState, {
      frame: FRAME_COUNT - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 3,
      },
    });

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      tween.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-0"
    />
  );
}
// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const FRAME_COUNT = 376;

// const currentFrame = (index: number) =>
//   `/frames/frame_${String(index + 1).padStart(4, "0")}.jpg`;

// export default function Page() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const sectionRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     const canvasEl = canvasRef.current;
//     const sectionEl = sectionRef.current;

//     if (!canvasEl || !sectionEl) return;

//     const ctx = canvasEl.getContext("2d");
//     if (!ctx) return;

//     const images: HTMLImageElement[] = [];
//     const frameState = { frame: 0 };

//     const render = () => {
//       const image = images[Math.round(frameState.frame)];
//       if (!image) return;

//       const canvasRatio = canvasEl.width / canvasEl.height;
//       const imageRatio = image.width / image.height;

//       let drawWidth = canvasEl.width;
//       let drawHeight = canvasEl.height;
//       let offsetX = 0;
//       let offsetY = 0;

//       if (imageRatio > canvasRatio) {
//         drawHeight = canvasEl.height;
//         drawWidth = drawHeight * imageRatio;
//         offsetX = (canvasEl.width - drawWidth) / 2;
//       } else {
//         drawWidth = canvasEl.width;
//         drawHeight = drawWidth / imageRatio;
//         offsetY = (canvasEl.height - drawHeight) / 2;
//       }

//       ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
//       ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
//     };

//     const resizeCanvas = () => {
//       canvasEl.width = window.innerWidth;
//       canvasEl.height = window.innerHeight;
//       render();
//     };

//     for (let i = 0; i < FRAME_COUNT; i++) {
//       const img = new Image();
//       img.src = currentFrame(i);
//       images.push(img);
//     }

//     images[0].onload = () => {
//       resizeCanvas();
//       render();
//     };

//     const tween = gsap.to(frameState, {
//       frame: FRAME_COUNT - 1,
//       snap: "frame",
//       ease: "none",
//       onUpdate: render,
//       scrollTrigger: {
//         trigger: sectionEl,
//         start: "top top",
//         end: "+=4000",
//         scrub: 1,
//         pin: true,
//       },
//     });

//     window.addEventListener("resize", resizeCanvas);

//     return () => {
//       window.removeEventListener("resize", resizeCanvas);
//       tween.kill();
//       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//     };
//   }, []);

//   return (
//     <main>
//       <section
//         ref={sectionRef}
//         className="relative h-screen w-full overflow-hidden bg-black"
//       >
//         <canvas ref={canvasRef} className="block h-screen w-full" />
//       </section>

      
//     </main>
//   );
// }
