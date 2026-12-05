import React, { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const navItems = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'services', name: 'Services' },
  { id: 'portfolio', name: 'Portfolio' },
  { id: 'insights', name: 'Insights' },
  { id: 'contact', name: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = (page: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-custom bg-bg-dark/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <button onClick={() => navigate('home')} className="group flex min-h-11 items-center gap-3 text-left" aria-label="Insight Forge home">
          <span className="h-11 w-11 rounded-lg border border-border-custom bg-bg-surface p-1 transition-colors group-hover:border-brand-primary">
            <img src="/logo.webp" alt="" width="120" height="77" fetchPriority="high" decoding="async" className="h-full w-full object-contain" />
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-base font-semibold tracking-wide text-text-primary">INSIGHT FORGE</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-accent-gold">Systems &amp; Intelligence</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map(item => (
            <button key={item.id} onClick={() => navigate(item.id)} aria-current={currentPage === item.id ? 'page' : undefined} className={`min-h-11 rounded-md px-3 py-2 font-display text-sm transition-colors ${currentPage === item.id ? 'bg-brand-primary/10 text-accent-gold' : 'text-text-secondary hover:bg-bg-surface hover:text-text-primary'}`}>
              {item.name}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMobileMenuOpen(open => !open)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-text-secondary hover:bg-bg-surface hover:text-text-primary lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>

        <button onClick={() => navigate('contact')} className="hidden min-h-11 items-center gap-2 rounded-lg border border-accent-gold/30 px-4 py-2 font-mono text-xs text-accent-gold transition-colors hover:border-accent-gold hover:bg-accent-gold/10 lg:inline-flex">
          <Terminal className="h-4 w-4" aria-hidden="true" /> Start a project
        </button>
      </div>

      <nav id="mobile-navigation" className={`${mobileMenuOpen ? 'block' : 'hidden'} border-t border-border-custom bg-bg-surface px-4 py-4 shadow-xl lg:hidden`} aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => navigate(item.id)} aria-current={currentPage === item.id ? 'page' : undefined} className={`min-h-11 rounded-lg px-4 py-3 text-left font-display text-sm transition-colors ${currentPage === item.id ? 'bg-brand-primary/10 text-accent-gold' : 'text-text-secondary hover:bg-bg-dark hover:text-text-primary'}`}>
              {item.name}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};
