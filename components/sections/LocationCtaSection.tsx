'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/Button';
import { ResponsiveMedia } from '@/components/ui/ResponsiveMedia';

gsap.registerPlugin(ScrollTrigger);

export function LocationCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.to('.cta-item', {
        opacity: 1,
        x: 0,
        stagger: 0.14,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'bottom 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="local"
      className="relative z-20 bg-obsidian py-24 px-6 md:px-14 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Columna Izquierda: Título gigante superpuesto + Datos */}
        <div className="lg:col-span-8">
          <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-3 uppercase">
            VENÍ A PROBAR
          </span>
          <h2
            ref={titleRef}
            className="font-display text-[17vw] sm:text-[13vw] lg:text-[9.5vw] leading-[0.80] tracking-tight uppercase opacity-0 translate-y-8 select-none"
          >
            <span className="block text-stroke">TENÉS</span>
            <span className="block text-cheddar -mt-1 md:-mt-2">HAMBRE.</span>
            <span className="block text-bone -mt-1 md:-mt-2">LO</span>
            <span className="block text-bone -mt-1 md:-mt-2">SABEMOS.</span>
          </h2>

          <div className="mt-12 space-y-4 text-sm md:text-base text-bone/90">
            <div className="cta-item flex items-center gap-3 opacity-0 -translate-x-[5px]">
              <span className="text-ember text-lg">📍</span>
              <span>Calle Berlín 450, Miraflores, Lima</span>
            </div>
            <div className="cta-item flex items-center gap-3 opacity-0 -translate-x-[5px]">
              <span className="text-ember text-lg">🕒</span>
              <span>Martes a domingo · 1 PM a 1 AM</span>
            </div>
            <div className="cta-item flex items-center gap-3 opacity-0 -translate-x-[5px]">
              <span className="text-ember text-lg">🛵</span>
              <span>Delivery propio en Miraflores, Barranco y San Isidro</span>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="cta-item opacity-0 -translate-x-[5px]"
            >
              ● PEDÍ POR WHATSAPP
            </Button>
            <Button
              href="#menu"
              variant="outline"
              className="cta-item opacity-0 -translate-x-[5px]"
            >
              VER MENÚ
            </Button>
          </div>
        </div>

        {/* Columna Derecha: Mockup de celular inclinado y limpio */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative rotate-[4deg] hover:rotate-0 transition-transform duration-500">
            <div className="absolute -inset-6 bg-ember/25 blur-3xl rounded-full pointer-events-none" />
            <div className="relative w-64 sm:w-72 aspect-[9/17] rounded-[2.6rem] border-[5px] border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20" />
              <ResponsiveMedia
                videoSrc="/videos/cheddar.mp4"
                mobileImageSrc="/images/cheddar-mobile.jpg"
                alt="Smash burger chorreando cheddar"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
