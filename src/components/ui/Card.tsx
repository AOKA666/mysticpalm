import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-br from-mystic-900/60 to-space-950/80 border border-nebula p-5 sm:p-6 shadow-card ${hover ? 'hover:shadow-card-hover transition-shadow duration-300' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
