import { HeroSection } from '@/components/sections/HeroSection';
import { MenuDeckSection } from '@/components/sections/MenuDeckSection';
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
      {/* Espacio temporal para probar el scroll del Hero */}
      <div className="h-screen bg-obsidian" />
    </main>
  );
}
