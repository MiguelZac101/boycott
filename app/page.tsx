import { HeroSection } from '@/components/sections/HeroSection';

export default function Home() {
  return (
    <main className="bg-obsidian min-h-screen">
      <HeroSection />
      {/* Espacio temporal para probar el scroll del Hero */}
      <div className="h-screen bg-obsidian" />
    </main>
  );
}
