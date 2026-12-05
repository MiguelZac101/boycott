'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_ITEMS } from '@/data/landingData';

gsap.registerPlugin(ScrollTrigger);

const FAN_ANGLES = [-21, -14, -7, 0, 7, 14, 21];
const FAN_X = [-570, -380, -190, 0, 190, 380, 570];
const FAN_Y = [135, 62, 16, 0, 16, 62, 135];

export function MenuDeckSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isRevealedRef = useRef(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const xScale = window.innerWidth < 768 ? 0.34 : 1;

      const tlDeck = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.8,
        },
      });

      // Fase 0: El título monumental sube cuando la sección ya está fijada en pantalla
      tlDeck.fromTo(
        headerRef.current,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.3 },
        0
      );

      // Fase 1: Despliegue en abanico formando el óvalo
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        tlDeck.to(
          card,
          {
            x: FAN_X[i] * xScale,
            y: FAN_Y[i],
            rotateZ: FAN_ANGLES[i],
            duration: 0.8,
            ease: 'power2.out',
          },
          0.2
        );
      });

      // Fase 2: Volteo 3D secuencial de izquierda a derecha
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
    }, sectionRef);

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
      y: FAN_Y[index] - 55,
      scale: 1.12,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const resetCard = (index: number) => {
    if (!isRevealedRef.current) return;
    const card = cardsRef.current[index];
    if (!card) return;

    setActiveCard((prev) => (prev === index ? null : prev));
    card.style.zIndex = String(index + 1);
    gsap.to(card, {
      rotateZ: FAN_ANGLES[index],
      y: FAN_Y[index],
      scale: 1,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleCardTap = (index: number) => {
    if (!isRevealedRef.current) return;
    if (activeCard === index) {
      resetCard(index);
    } else {
      if (activeCard !== null) resetCard(activeCard);
      elevateCard(index);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative z-20 bg-obsidian h-screen flex flex-col justify-between py-8 overflow-hidden"
    >
      {/* Título Monumental */}
      <div ref={headerRef} className="text-center px-4 opacity-0 translate-y-8">
        <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-1 uppercase">
          EL MENÚ
        </span>
        <h2 className="font-display text-[13vw] sm:text-[9.5vw] leading-[0.88] tracking-tight uppercase">
          <span className="text-bone">ELEGÍ TU </span>
          <span className="text-cheddar">ARMA</span>
        </h2>
      </div>

      {/* Escenario 3D de las 7 Cartas */}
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
              onClick={() => handleCardTap(i)}
              className="burger-card absolute w-52 sm:w-[260px] h-80 sm:h-[375px] rounded-2xl cursor-pointer select-none"
            >
              {/* Reverso Rojo BOYCOTT */}
              <div className="card-face absolute inset-0 rounded-2xl bg-ember border-2 border-white/15 flex items-center justify-center shadow-2xl">
                <span className="font-display text-5xl tracking-wider text-bone">
                  BOYCOTT
                </span>
              </div>

              {/* Anverso con Hamburguesa */}
              <div className="card-face card-front absolute inset-0 rounded-2xl bg-[#141414] border border-white/15 overflow-hidden flex flex-col justify-between shadow-2xl">
                <div className="relative h-40 sm:h-48 w-full overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 208px, 260px"
                    className="object-cover"
                  />
                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-ember text-bone text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider z-10">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-bone tracking-wide">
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

      {/* Indicador inferior */}
      <div className="text-center text-xs font-bold tracking-[0.2em] text-neutral-400 uppercase pb-2">
        <span className="hidden md:inline">👆 PASÁ EL MOUSE POR LAS CARTAS</span>
        <span className="md:hidden">👆 TOCÁ UNA CARTA PARA VERLA</span>
      </div>
    </section>
  );
}
