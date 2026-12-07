'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/Button';
import { ResponsiveMedia } from '@/components/ui/ResponsiveMedia';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
        const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Parallax del fondo solo en escritorio para no recortar la foto 9:16 en móvil
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -10 },
          {
            yPercent: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // El contenido sube más rápido y empuja el menú a 20px (funciona en móvil y desktop)
      gsap.to(contentRef.current, {
        yPercent: -42,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: () => {
            if (!navbarRef.current || !eyebrowRef.current) return;
            const navBottom = navbarRef.current.offsetHeight;
            const eyebrowTop = eyebrowRef.current.getBoundingClientRect().top;
            const distance = eyebrowTop - navBottom;

            if (distance <= 20) {
              const push = distance - 20;
              const fade = Math.max(0, 1 + push / 70);
              gsap.set(navbarRef.current, {
                y: push,
                opacity: fade,
                pointerEvents: fade < 0.1 ? 'none' : 'auto',
              });
            } else {
              gsap.set(navbarRef.current, { y: 0, opacity: 1, pointerEvents: 'auto' });
            }
          },
        },
      });
    }, wrapperRef);


    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapperRef} className="relative h-screen w-full overflow-hidden bg-obsidian">
      {/* Fondo Multimedia Responsivo (100% exacto en móvil / 130% con parallax en desktop) */}
      <div
        ref={bgRef}
        className="absolute inset-x-0 top-0 h-full md:-top-[15%] md:h-[130%] w-full z-0 pointer-events-none"
      >
        <ResponsiveMedia
          videoSrc="/videos/hero.mp4"
          mobileImageSrc="/images/hero-mobile.jpg"
          alt="Smash burgers en la plancha"
          className="brightness-75"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
      </div>

      {/* Navbar fija hasta colisión a 20px */}
      <header
        ref={navbarRef}
        className="fixed top-0 inset-x-0 z-40 w-full px-6 md:px-14 py-6 flex items-center justify-between"
      >
        <a href="#" className="font-display text-3xl tracking-wider text-bone">
          BOYCOTT
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.2em] text-bone/80">
          <a href="#menu" className="hover:text-cheddar transition">MENÚ</a>
          <a href="#ritual" className="hover:text-cheddar transition">EL RITUAL</a>
          <a href="#resenas" className="hover:text-cheddar transition">RESEÑAS</a>
          <a href="#local" className="hover:text-cheddar transition">LOCAL</a>
        </nav>

        <Button href="#local" variant="primary" size="sm">
          PEDIR YA
        </Button>
      </header>

      {/* Contenido Hero */}
      <div
        ref={contentRef}
        className="relative z-20 h-full w-full px-6 md:px-14 pb-10 flex flex-col justify-end"
      >
        <div ref={eyebrowRef} className="flex items-center gap-3 mb-2">
          <span className="w-8 h-[2px] bg-cheddar" />
          <span className="text-cheddar text-xs md:text-sm font-bold tracking-[0.25em] uppercase">
            SMASH BURGERS · MIRAFLORES · LIMA
          </span>
        </div>

        <h1 className="font-display text-[21vw] md:text-[17.5vw] leading-[0.86] tracking-tight text-bone uppercase select-none">
          BOYCOTT
        </h1>

        <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          <p className="text-sm md:text-base text-bone/85 max-w-sm leading-relaxed">
            Bolita de 120 g, <strong className="text-bone font-bold">plancha a 230°</strong>, aplastada sin reglas. Bordes crocantes y cheddar que chorrea.
          </p>

          <div className="flex items-center justify-start md:justify-center gap-8 md:gap-10">
            <div>
              <div className="font-display text-3xl text-bone">
                4.9<span className="text-cheddar">★</span>
              </div>
              <div className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">En Google</div>
            </div>
            <div>
              <div className="font-display text-3xl text-bone">12 MIN</div>
              <div className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">En tu mesa</div>
            </div>
            <div>
              <div className="font-display text-3xl text-bone">2 AM</div>
              <div className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">Jue a Dom</div>
            </div>
          </div>

          <div className="flex items-center md:justify-end gap-4">
            <Button href="#menu" variant="outline">
              VER MENÚ
            </Button>
            <Button href="#local" variant="primary">
              PEDIR AHORA
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
