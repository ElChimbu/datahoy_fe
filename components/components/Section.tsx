'use client';

import React from 'react';

export interface SectionProps {
  id?: string;
  backgroundColor?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  children?: React.ReactNode;
}

export function Section({
  id,
  backgroundColor = 'white',
  padding = 'md',
  children,
}: SectionProps) {
  const paddingClasses = {
    none: '',
    sm: 'py-4',
    md: 'py-8',
    lg: 'py-12',
    xl: 'py-16',
  };

  // Manejar colores de background dinámicamente
  const getBackgroundClass = () => {
    if (!backgroundColor || backgroundColor === 'white') {
      return 'bg-white';
    }
    // Si es un color de Tailwind válido, usar la clase
    const validColors = ['gray', 'blue', 'red', 'green', 'yellow', 'purple', 'pink'];
    if (validColors.includes(backgroundColor)) {
      return `bg-${backgroundColor}-50`;
    }
    // Si es un color personalizado (hex, rgb, etc.), usar style
    return '';
  };

  const bgClass = getBackgroundClass();
  const bgStyle = !bgClass && backgroundColor ? { backgroundColor } : {};

  return (
    <section
      id={id}
      className={`${paddingClasses[padding]} ${bgClass}`}
      style={bgStyle}
    >
      <div className="max-w-7xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
}
