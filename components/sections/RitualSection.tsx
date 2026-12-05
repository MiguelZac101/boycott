'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ResponsiveMedia } from '@/components/ui/ResponsiveMedia';

gsap.registerPlugin(ScrollTrigger);

interface StepItem {
  num: string;
  badge: string;
  tag: string;
  title: string;
  videoSrc: string;
  mobileImageSrc: string;
  offsetClass: string;
}

const STEPS: StepItem[] = [
  {
    num: '01',
    badge: '80/20',
    tag: 'LA MASA',
    title: '120 G DE CARNE PURA',
    videoSrc: '/videos/paso1.mp4',
    mobileImageSrc: '/images/paso1-mobile.jpg',
    offsetClass: '', // Posición base (0px)
  },
  {
    num: '02',
    badge: '230°C',
    tag: 'EL FUEGO',
    title: 'APLASTADA A 230°',
    videoSrc: '/videos/paso2.mp4',
    mobileImageSrc: '/images/paso2-mobile.jpg',
    offsetClass: 'md:mt-[60px]', // 60px más abajo en escritorio
  },
  {
    num: '03',
    badge: 'X2',
    tag: 'EL CHEDDAR',
    title: 'QUE CHORREE',
    videoSrc: '/videos/cheddar.mp4',
    mobileImageSrc: '/images/cheddar-mobile.jpg',
    offsetClass: 'md:mt-[30px]', // 30px más abajo en escritorio
  },
];

export function RitualSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ritualHeaderRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // BLOQUE 2: Revelado enmascarado sincronizado por línea
      gsap.to('.ritual-line', {
        clipPath: 'inset(0 0 0% 0)',
        ease: 'none',
        scrollTrigger: {
          trigger: ritualHeaderRef.current,
          start: 'top 75%',
          end: 'top 35%',
          scrub: 0.6,
        },
      });

      gsap.to('.ritual-desc', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ritualHeaderRef.current,
          start: 'top 60%',
        },
      });

      // BLOQUE 3: Cascada izquierda -> derecha (Números suben desde y: 95 inclinados a -22°)
      const pasoCards = gsap.utils.toArray<HTMLElement>('.paso-card');
      const tlPasos = gsap.timeline({
        scrollTrigger: {
          trigger: ritualHeaderRef.current,
          start: 'top 15%',
          once: true,
        },
      });

      pasoCards.forEach((card, idx) => {
        const num = card.querySelector('.paso-num');
        const vid = card.querySelector('.paso-video');
        const txt = card.querySelector('.paso-text');
        const offset = idx * 0.22;

        tlPasos
          .fromTo(
            num,
            {
              y: 95,
              rotation: -22,
              opacity: 0,
            },
            {
              y: 0,
              rotation: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
            },
            offset
          )
          .to(
            vid,
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 0.7,
              ease: 'power3.out',
            },
            offset + 0.14
          )
          .to(
            txt,
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
            },
            offset + 0.35
          );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-20 bg-obsidian">
      {/* BLOQUE 2: ENCABEZADO DEL RITUAL */}
      <section ref={ritualHeaderRef} id="ritual" className="pt-28 pb-16 px-6 md:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-3 uppercase">
              EL RITUAL
            </span>
            <h2 className="font-display text-6xl md:text-8xl leading-[0.9] uppercase">
              <span className="block text-bone clip-reveal ritual-line">TRES PASOS.</span>
              <span className="block text-ember clip-reveal ritual-line">CERO PIEDAD.</span>
            </h2>
          </div>

          <div className="md:col-span-5">
            <p className="ritual-desc text-neutral-300 text-base md:text-lg leading-relaxed max-w-md opacity-0 translate-y-4">
              No es comida rápida, es precisión a alta temperatura. Sin vueltas, sin adornos y directo a lo que importa.
            </p>
          </div>
        </div>
      </section>

      {/* BLOQUE 3: GRID ESCALONADO DE 3 PASOS */}
      <section id="pasos-section" className="py-12 pb-32 px-6 md:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {STEPS.map((step) => (
            <div key={step.num} className={`paso-card relative pt-8 ${step.offsetClass}`}>
              <span className="paso-num font-display text-7xl text-cheddar absolute -top-2 left-2 z-20 select-none">
                {step.num}
              </span>

              <div className="paso-video clip-blind relative aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900">
                <ResponsiveMedia
                  videoSrc={step.videoSrc}
                  mobileImageSrc={step.mobileImageSrc}
                  alt={step.title}
                />
                <span className="absolute bottom-3 right-3 bg-cheddar text-obsidian font-display text-sm px-3 py-1 rounded">
                  {step.badge}
                </span>
              </div>

              <div className="paso-text mt-5 opacity-0 translate-y-4">
                <span className="inline-block bg-ember text-bone text-[10px] font-extrabold tracking-widest px-2.5 py-1 rounded-full uppercase mb-2">
                  {step.tag}
                </span>
                <h3 className="font-display text-3xl text-bone tracking-wide">{step.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
