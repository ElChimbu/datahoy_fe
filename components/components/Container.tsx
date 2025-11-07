'use client';

import React from 'react';

export interface ContainerProps {
  id?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean;
  children?: React.ReactNode;
}

export function Container({
  id,
  maxWidth = 'xl',
  padding = true,
  children,
}: ContainerProps) {
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  return (
    <div
      id={id}
      className={`${maxWidthClasses[maxWidth]} mx-auto ${padding ? 'px-4' : ''}`}
    >
      {children}
    </div>
  );
}

