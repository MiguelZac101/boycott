'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_ITEMS } from '@/data/landingData';

gsap.registerPlugin(ScrollTrigger);

const FAN_ANGLES = [-21, -14, -7, 0, 7, 14, 21];
const FAN_X_RATIO = [-1, -0.66, -0.33, 0, 0.33, 0.66, 1];
const FAN_Y_DESKTOP = [135, 62, 16, 0, 16, 62, 135];

export function MenuDeckSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopSectionRef = useRef<HTMLElement>(null);
  const desktopHeaderRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isRevealedRef = useRef(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 1. ESCRITORIO (>= 768px): Mazo de cartas 3D en óvalo con pin y volteo
      mm.add('(min-width: 768px)', () => {
        const vw = window.innerWidth;
        const maxSpread = vw < 1024 ? vw * 0.36 : Math.min(560, vw * 0.38);

        const tlDeck = gsap.timeline({
          scrollTrigger: {
            trigger: desktopSectionRef.current,
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        tlDeck.fromTo(
          desktopHeaderRef.current,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.3 },
          0
        );

        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          tlDeck.to(
            card,
            {
              x: FAN_X_RATIO[i] * maxSpread,
              y: FAN_Y_DESKTOP[i],
              rotateZ: FAN_ANGLES[i],
              duration: 0.8,
              ease: 'power2.out',
            },
            0.2
          );
        });

        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          tlDeck.to(
            card,
            {
              rotateY: 180,
              duration: 0.45,
              onComplete: () => {
                if (i === MENU_ITEMS.length - 1) isRevealedRef.current = true;
              },
              onReverseComplete: () => {
                isRevealedRef.current = false;
                setActiveCard(null);
              },
            },
            1.05 + i * 0.12
          );
        });
      });

      // 2. MÓVIL (< 768px): Entrada escalonada limpia en listado vertical
      mm.add('(max-width: 767px)', () => {
        const mobileCards = gsap.utils.toArray<HTMLElement>('.mobile-menu-card');
        mobileCards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const elevateCard = (index: number) => {
    if (!isRevealedRef.current) return;
    const card = cardsRef.current[index];
    if (!card) return;

    setActiveCard(index);
    card.style.zIndex = '50';
    gsap.to(card, {
      rotateZ: 0,
      y: FAN_Y_DESKTOP[index] - 55,
      scale: 1.12,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const resetCard = (index: number) => {
    if (!isRevealedRef.current) return;
    const card = cardsRef.current[index];
    if (!card) return;

    const vw = window.innerWidth;
    const maxSpread = vw < 1024 ? vw * 0.36 : Math.min(560, vw * 0.38);

    setActiveCard((prev) => (prev === index ? null : prev));
    card.style.zIndex = String(index + 1);
    gsap.to(card, {
      x: FAN_X_RATIO[index] * maxSpread,
      rotateZ: FAN_ANGLES[index],
      y: FAN_Y_DESKTOP[index],
      scale: 1,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  return (
    <div ref={containerRef} id="menu" className="relative z-20 bg-obsidian">
      {/* VISTA MÓVIL (< 768px): LISTADO VERTICAL TIPO EDITORIAL */}
      <section className="md:hidden py-24 px-6">
        <div className="mb-12">
          <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-2 uppercase">
            EL MENÚ
          </span>
          <h2 className="font-display text-6xl leading-[0.9] uppercase">
            <span className="block text-bone">ELEGÍ TU</span>
            <span className="block text-cheddar">ARMA</span>
          </h2>
        </div>

        <div className="space-y-8">
          {MENU_ITEMS.map((item) => (
            <article
              key={item.id}
              className="mobile-menu-card rounded-2xl bg-[#141414] border border-white/10 overflow-hidden shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 bg-ember text-bone text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider z-10">
                    {item.tag}
                  </span>
                )}
              </div>

              <div className="p-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-3xl text-bone tracking-wide">
                    {item.name}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>

                <span className="shrink-0 bg-cheddar text-obsidian font-extrabold text-sm px-4 py-1.5 rounded-full">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VISTA ESCRITORIO (>= 768px): MAZO DE 7 CARTAS 3D EN ÓVALO */}
      <section
        ref={desktopSectionRef}
        className="hidden md:flex h-screen flex-col justify-between py-8 overflow-hidden"
      >
        <div ref={desktopHeaderRef} className="text-center px-4 opacity-0 translate-y-8">
          <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-1 uppercase">
            EL MENÚ
          </span>
          <h2 className="font-display text-[9.5vw] leading-[0.88] tracking-tight uppercase">
            <span className="text-bone">ELEGÍ TU </span>
            <span className="text-cheddar">ARMA</span>
          </h2>
        </div>

        <div className="perspective-stage relative flex-1 flex items-center justify-center w-full max-w-[1440px] mx-auto -mt-6">
          {MENU_ITEMS.map((item, i) => {
            const isHovered = activeCard === i;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                style={{ zIndex: i + 1 }}
                onMouseEnter={() => elevateCard(i)}
                onMouseLeave={() => resetCard(i)}
                className="burger-card absolute w-48 lg:w-[250px] h-76 lg:h-[365px] rounded-2xl cursor-pointer select-none"
              >
                <div className="card-face absolute inset-0 rounded-2xl bg-ember border-2 border-white/15 flex items-center justify-center shadow-2xl">
                  <span className="font-display text-4xl lg:text-5xl tracking-wider text-bone">
                    BOYCOTT
                  </span>
                </div>

                <div className="card-face card-front absolute inset-0 rounded-2xl bg-[#141414] border border-white/15 overflow-hidden flex flex-col justify-between shadow-2xl">
                  <div className="relative h-36 lg:h-48 w-full overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1024px) 192px, 250px"
                      className="object-cover"
                    />
                    {item.tag && (
                      <span className="absolute top-3 left-3 bg-ember text-bone text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider z-10">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 lg:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl lg:text-2xl text-bone tracking-wide leading-none">
                        {item.name}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-snug mt-1.5">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <span className="bg-cheddar text-obsidian font-extrabold text-sm px-3.5 py-1 rounded-full">
                        {item.price}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full bg-bone text-obsidian font-black flex items-center justify-center text-base transition-opacity duration-300 ${
                          isHovered ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        +
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center text-xs font-bold tracking-[0.2em] text-neutral-400 uppercase pb-2">
          👆 PASÁ EL MOUSE POR LAS CARTAS
        </div>
      </section>
    </div>
  );
}
