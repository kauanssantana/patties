import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MenuCollabsSection } from "@/components/MenuCollabsSection";
import { PortinhasSection } from "@/components/PortinhasSection";
import { StorySection } from "@/components/StorySection";
import { TopbarHeader } from "@/components/TopbarHeader";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <TopbarHeader />
      <main className="flex-1">
        <HeroSection />
        <StorySection />
        <MenuCollabsSection />
        <PortinhasSection />
      </main>
      <Footer />
    </div>
  );
}
