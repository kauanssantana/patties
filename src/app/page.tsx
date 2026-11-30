import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { PortinhasSection } from "@/components/PortinhasSection";
import { StorySection } from "@/components/StorySection";
import { TopbarHeader } from "@/components/TopbarHeader";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <TopbarHeader />
      <main className="flex-1">
        <HeroSection />
        <ManifestoSection />
        <StorySection />
        <PortinhasSection />
      </main>
      <Footer />
    </div>
  );
}
