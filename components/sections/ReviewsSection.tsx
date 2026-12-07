'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REVIEWS_ROW_1, REVIEWS_ROW_2, ReviewItem } from '@/data/landingData';

gsap.registerPlugin(ScrollTrigger);

function ReviewCard({ review, fullWidth = false }: { review: ReviewItem; fullWidth?: boolean }) {
  return (
    <div
      className={`${
        fullWidth ? 'w-full' : 'w-80 shrink-0'
      } rounded-2xl bg-[#121212] border border-white/10 hover:border-white/40 p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
    >
      <div>
        <div className="text-cheddar text-xs tracking-widest mb-3">★★★★★</div>
        <p className="text-sm text-bone/90 leading-relaxed">{review.text}</p>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-ember text-bone font-bold text-xs flex items-center justify-center">
          {review.name.charAt(0)}
        </div>
        <div>
          <div className="text-xs font-bold text-bone">{review.name}</div>
          <div className="text-[11px] text-neutral-500">{review.sub}</div>
        </div>
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      // ESCRITORIO (>= 768px): Carrusel doble cruzado
      mm.add('(min-width: 768px)', () => {
        gsap.to(row1Ref.current, {
          x: -280,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to(row2Ref.current, {
          x: 80,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      // MÓVIL (< 768px): Aparición vertical tarjeta por tarjeta
      mm.add('(max-width: 767px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.mobile-review-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resenas"
      className="relative z-20 bg-obsidian py-24 md:py-28 overflow-hidden"
    >
      <div
        ref={headerRef}
        className="max-w-7xl mx-auto px-6 md:px-14 mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 opacity-0 translate-y-8"
      >
        <div>
          <span className="block text-xs font-bold tracking-[0.25em] text-neutral-400 mb-3 uppercase">
            TESTIMONIOS
          </span>
          <h2 className="font-display text-6xl md:text-8xl leading-[0.9] uppercase">
            <span className="block text-bone">LA GENTE</span>
            <span className="block text-ember">HABLA.</span>
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-display text-6xl text-cheddar">4.9</span>
          <div>
            <div className="text-cheddar text-sm tracking-widest">★★★★★</div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider">
              +1.200 reseñas verificadas
            </div>
          </div>
        </div>
      </div>

      {/* VISTA MÓVIL (< 768px): Listado vertical legible */}
      <div className="md:hidden px-6 space-y-4">
        {REVIEWS_ROW_1.map((review) => (
          <div key={review.id} className="mobile-review-card">
            <ReviewCard review={review} fullWidth />
          </div>
        ))}
      </div>

      {/* VISTA ESCRITORIO (>= 768px): Carrusel doble cruzado */}
      <div className="hidden md:block space-y-6">
        <div ref={row1Ref} className="flex gap-6 w-max pl-6">
          {REVIEWS_ROW_1.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div ref={row2Ref} className="flex gap-6 w-max -translate-x-64">
          {REVIEWS_ROW_2.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
