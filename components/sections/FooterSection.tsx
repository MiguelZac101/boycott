'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ['B', 'O', 'Y', 'C', 'O', 'T', 'T'];

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.footer-char', {
        clipPath: 'inset(0% 0 0 0)',
        duration: 0.85,
        stagger: 0.085,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-20 bg-obsidian pt-10 pb-8 px-6 md:px-14 border-t border-white/10"
    >
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
        <span>BOYCOTT Smash Burgers © 2026</span>
        <span>Instagram · TikTok · WhatsApp</span>
        <span>Hecho con fuego en Lima, Perú</span>
      </div>

      <div className="my-4 py-2 flex justify-center items-center font-display text-[21.5vw] leading-[0.95] text-ember uppercase select-none">
        {LETTERS.map((char, index) => (
          <span
            key={index}
            className="footer-char inline-block"
            style={{ clipPath: 'inset(100% 0 0 0)' }}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-neutral-500">
        <span>Política de privacidad · Términos y condiciones</span>
        <span>Diseño & Desarrollo · Tu Portafolio</span>
      </div>
    </footer>
  );
}
