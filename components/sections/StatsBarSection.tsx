'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  target: number;
  decimals?: number;
  formatDots?: boolean;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 48202, formatDots: true, suffix: '+', label: 'Burgers aplastadas este año' },
  { target: 228, suffix: '°C', label: 'Temperatura de la plancha' },
  { target: 4.8, decimals: 1, suffix: '★', label: 'Reseñas en Google' },
  { target: 12, suffix: 'min', label: 'De la plancha a tu mano' },
];

export function StatsBarSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      STATS.forEach((stat, i) => {
        const el = numberRefs.current[i];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.target,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            const decimals = stat.decimals ?? 0;
            let formatted = counter.val.toFixed(decimals);
            if (stat.formatDots) {
              formatted = Math.round(counter.val)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            }
            el.textContent = formatted;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-obsidian border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="stat-box relative overflow-hidden p-8 md:p-12 cursor-default"
          >
            <div className="stat-curtain absolute inset-0 bg-ember z-0" />
            <div className="relative z-10">
              <div className="font-display text-5xl md:text-6xl text-bone flex items-start">
                <span
                  ref={(el) => {
                    numberRefs.current[i] = el;
                  }}
                >
                  0
                </span>
                <span className="stat-suffix text-ember text-2xl ml-1 transition-colors">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2 text-xs text-bone/75">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
