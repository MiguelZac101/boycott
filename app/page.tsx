import { HeroSection } from '@/components/sections/HeroSection';
import { RitualSection } from '@/components/sections/RitualSection';

export default function Home() {
  return (
    <main className="bg-obsidian min-h-screen">
      <HeroSection />
      <RitualSection />
      {/* Espacio temporal para probar el scroll del Hero */}
      <div className="h-screen bg-obsidian" />
    </main>
  );
}
