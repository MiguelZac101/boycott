import type { Metadata } from 'next';
import { Anton, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'BOYCOTT — Smash Burgers · Lima',
  description: 'Bolita de 120g, plancha a 230°, aplastada sin reglas en Miraflores.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${anton.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-obsidian text-bone font-sans antialiased overflow-x-hidden selection:bg-cheddar selection:text-obsidian">
        {children}
      </body>
    </html>
  );
}
