'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ResponsiveMedia } from '@/components/ui/ResponsiveMedia';

gsap.registerPlugin(ScrollTrigger);

export function VideoMaskSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tlMask = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: 0.7,
        },
      });

      tlMask
        .to(overlayRef.current, { scale: 38, ease: 'power2.in', duration: 1.5 })
        .to(overlayRef.current, { opacity: 0, duration: 0.2 }, 1.35)
        .to(
          captionRef.current,
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          1.5
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 h-screen w-full overflow-hidden bg-obsidian"
    >
      <ResponsiveMedia
        videoSrc="/videos/cheddar.mp4"
        mobileImageSrc="/images/cheddar-mobile.jpg"
        alt="Queso cheddar derritiéndose sobre smash burger"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

      {/* Máscara SVG BOYCOTT con zoom infinito */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 pointer-events-none origin-center"
      >
        {/* Máscara Vertical para Móvil (< 768px) */}
        <svg
          viewBox="0 0 1080 1920"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full md:hidden"
        >
          <defs>
            <mask id="boycott-zoom-mask-mobile">
              <rect width="1080" height="1920" fill="white" />
              <text
                x="540"
                y="960"
                textAnchor="middle"
                dominantBaseline="central"
                transform="rotate(-90 540 960)"
                fontFamily="var(--font-anton), Anton, sans-serif"
                fontSize="360"
                letterSpacing="14"
                fill="black"
              >
                BOYCOTT
              </text>
            </mask>
          </defs>
          <rect
            width="1080"
            height="1920"
            fill="#0A0A0A"
            mask="url(#boycott-zoom-mask-mobile)"
          />
        </svg>

        {/* Máscara Horizontal para Escritorio (>= 768px) */}
        <svg
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          className="hidden md:block w-full h-full"
        >
          <defs>
            <mask id="boycott-zoom-mask-desktop">
              <rect width="1920" height="1080" fill="white" />
              <text
                x="50%"
                y="54%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="var(--font-anton), Anton, sans-serif"
                fontSize="380"
                letterSpacing="10"
                fill="black"
              >
                BOYCOTT
              </text>
            </mask>
          </defs>
          <rect
            width="1920"
            height="1080"
            fill="#0A0A0A"
            mask="url(#boycott-zoom-mask-desktop)"
          />
        </svg>
      </div>

      {/* Caption que aparece al atravesar la máscara */}
      <div
        ref={captionRef}
        className="absolute bottom-12 left-6 md:left-14 z-20 opacity-0 translate-y-10"
      >
        <h2 className="font-display text-6xl md:text-8xl leading-[0.9] uppercase">
          <span className="block text-bone">MIRA COMO</span>
          <span className="block text-cheddar">SE DERRITE.</span>
        </h2>
      </div>
    </section>
  );
}
