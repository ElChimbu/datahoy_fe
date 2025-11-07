'use client';

import React from 'react';

export interface ArticleListProps {
  id?: string;
  title?: string;
  columns?: 1 | 2 | 3 | 4;
  children?: React.ReactNode;
}

export function ArticleList({
  id,
  title,
  columns = 3,
  children,
}: ArticleListProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section id={id} className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl font-bold mb-8 text-gray-900">{title}</h2>
        )}
        <div className={`grid ${gridCols[columns]} gap-6`}>
          {children}
        </div>
      </div>
    </section>
  );
}

