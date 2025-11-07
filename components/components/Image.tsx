'use client';

import React from 'react';

export interface ImageProps {
  id?: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

export function Image({
  id,
  src,
  alt,
  width,
  height,
  className = '',
  objectFit = 'cover',
}: ImageProps) {
  return (
    <img
      id={id}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${className} object-${objectFit}`}
    />
  );
}

