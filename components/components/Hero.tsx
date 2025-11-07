'use client';

import React from 'react';

export interface HeroProps {
  id?: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
  children?: React.ReactNode;
}

export function Hero({
  id,
  title,
  subtitle,
  backgroundImage,
  ctaText,
  ctaLink,
  children,
}: HeroProps) {
  const backgroundStyle = backgroundImage
    ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {};

  return (
    <section
      id={id}
      className="relative min-h-[500px] flex items-center justify-center text-white"
      style={backgroundStyle}
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-black/50 z-0" />
      )}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-xl md:text-2xl mb-8 text-gray-200">{subtitle}</p>
        )}
        {ctaText && ctaLink && (
          <a
            href={ctaLink}
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            {ctaText}
          </a>
        )}
        {children}
      </div>
    </section>
  );
}

