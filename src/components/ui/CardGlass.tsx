import React from 'react';

interface CardGlassProps {
  children: React.ReactNode;
  className?: string;
}

export const CardGlass: React.FC<CardGlassProps> = ({ children, className = '' }) => (
  <div className={`glass-card bg-bg-surface/80 backdrop-blur-md border border-border-custom rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 ${className}`}>
    {children}
  </div>
);
