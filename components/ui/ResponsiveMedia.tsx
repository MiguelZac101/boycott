'use client';

import React, { useSyncExternalStore } from 'react';
import Image from 'next/image';

interface ResponsiveMediaProps {
  videoSrc: string;
  mobileImageSrc: string;
  alt: string;
  className?: string;
}

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribe(callback: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function ResponsiveMedia({
  videoSrc,
  mobileImageSrc,
  alt,
  className = '',
}: ResponsiveMediaProps) {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!isDesktop) {
    return (
      <div className="relative w-full h-full">
        <Image
          src={mobileImageSrc}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${className}`}
        />
      </div>
    );
  }

  return (
    <video
      src={videoSrc}
      poster={mobileImageSrc}
      autoPlay
      loop
      muted
      playsInline
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
