import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { GalleryStripSection } from "@/components/GalleryStripSection";
import { HeroSection } from "@/components/HeroSection";
import { MenuCollabsSection } from "@/components/MenuCollabsSection";
import { VelocityMarquee } from "@/components/MotionPrimitives";
import { PortinhasSection } from "@/components/PortinhasSection";
import { StorySection } from "@/components/StorySection";
import { TopbarHeader } from "@/components/TopbarHeader";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <TopbarHeader />
      <main className="flex-1">
        <HeroSection />
        <VelocityMarquee />
        <GalleryStripSection />
        <StorySection />
        <MenuCollabsSection />
        <PortinhasSection />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
