import { FooterSection } from '@/components/sections/FooterSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { LocationCtaSection } from '@/components/sections/LocationCtaSection';
import { MenuDeckSection } from '@/components/sections/MenuDeckSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { RitualSection } from '@/components/sections/RitualSection';
import { StatsBarSection } from '@/components/sections/StatsBarSection';
import { VideoMaskSection } from '@/components/sections/VideoMaskSection';

export default function Home() {
  return (
    <main className="bg-obsidian min-h-screen">
      <HeroSection />
      <RitualSection />
      <MenuDeckSection/>     
      <VideoMaskSection />
      <StatsBarSection />               
      <ReviewsSection />
      <LocationCtaSection />
      <FooterSection />
    </main>
  );
}
