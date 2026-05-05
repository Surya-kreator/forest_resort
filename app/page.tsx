import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { StorytellingSection } from "@/components/storytelling-section";
import { GlassCardsSection } from "@/components/glass-cards-section";
import { Footer } from "@/components/footer";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { CustomCursor } from "@/components/custom-cursor";
import FrameCanvas from "@/components/frame-canvas";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <Navigation />
      <FrameCanvas />
      <div className="fixed inset-0 bg-black/20 pointer-events-none z-10" />

      <main className="relative z-20">
        <HeroSection />
        <StorytellingSection />
        <GlassCardsSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
