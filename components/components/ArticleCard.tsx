'use client';

import React from 'react';

export interface ArticleCardProps {
  id?: string;
  title: string;
  excerpt?: string;
  image?: string;
  author?: string;
  publishedAt?: string;
  category?: string;
  link?: string;
  children?: React.ReactNode;
}

export function ArticleCard({
  id,
  title,
  excerpt,
  image,
  author,
  publishedAt,
  category,
  link,
  children,
}: ArticleCardProps) {
  const cardContent = (
    <div
      id={id}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      {image && (
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        {category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
            {category}
          </span>
        )}
        <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>
        {excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
        )}
        {(author || publishedAt) && (
          <div className="flex items-center text-sm text-gray-500 mb-4">
            {author && <span className="mr-4">Por {author}</span>}
            {publishedAt && <span>{new Date(publishedAt).toLocaleDateString()}</span>}
          </div>
        )}
        {children}
      </div>
    </div>
  );

  if (link) {
    return (
      <a href={link} className="block">
        {cardContent}
      </a>
    );
  }

  return cardContent;
}

