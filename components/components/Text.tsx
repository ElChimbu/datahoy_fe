'use client';

import React from 'react';

export interface TextProps {
  id?: string;
  content: string;
  variant?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function Text({
  id,
  content,
  variant = 'p',
  align = 'left',
  className = '',
}: TextProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  const variantClasses = {
    p: 'text-base',
    h1: 'text-4xl font-bold',
    h2: 'text-3xl font-bold',
    h3: 'text-2xl font-semibold',
    h4: 'text-xl font-semibold',
    h5: 'text-lg font-medium',
    h6: 'text-base font-medium',
  };

  const Component = variant;

  return (
    <Component
      id={id}
      className={`${variantClasses[variant]} ${alignClasses[align]} ${className}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

