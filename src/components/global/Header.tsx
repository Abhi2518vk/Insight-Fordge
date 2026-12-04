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
    <header className="sticky top-0 z-50 bg-bg-dark/95 backdrop-blur-md border-b border-border-custom">
      <div className="max-w-7xl mx-auto px-6 min-h-20 flex items-center justify-between gap-5">
        <button onClick={() => navigate('home')} className="flex items-center gap-3 text-left group">
          <div className="h-11 w-11 rounded-lg border border-border-custom bg-bg-surface p-1 group-hover:border-brand-primary transition-colors">
            <img src="/logo.png" alt="Insight Forge" width="120" height="77" className="h-full w-full object-contain" />
          </div>
          <span className="hidden sm:flex flex-col"><span className="font-display font-semibold tracking-wide text-text-primary text-base">INSIGHT FORGE</span><span className="font-mono text-[9px] text-accent-gold tracking-wider uppercase">Technology & systems</span></span>
        </button>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map(item => <button key={item.id} onClick={() => navigate(item.id)} aria-current={currentPage === item.id ? 'page' : undefined} className={`px-3 py-2 rounded-md font-display text-sm transition-colors ${currentPage === item.id ? 'text-accent-gold bg-bg-surface/70 border border-border-custom/60' : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface/30'}`}>{item.name}</button>)}
        </nav>

        <button onClick={() => setMobileMenuOpen(open => !open)} className="lg:hidden min-h-11 min-w-11 flex items-center justify-center text-text-secondary hover:text-text-primary" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileMenuOpen}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <button onClick={() => navigate('contact')} className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs text-accent-gold border border-accent-gold/30 hover:border-accent-gold hover:bg-accent-gold/10 transition-colors"><Terminal className="w-4 h-4" /> Contact us</button>
      </div>

      {mobileMenuOpen && <nav className="lg:hidden border-t border-border-custom bg-bg-surface px-6 py-4 shadow-xl" aria-label="Mobile navigation"><div className="flex flex-col gap-2">{navItems.map(item => <button key={item.id} onClick={() => navigate(item.id)} className={`w-full text-left py-3 px-4 rounded-lg text-sm ${currentPage === item.id ? 'text-accent-gold bg-bg-dark border border-border-custom' : 'text-text-secondary hover:text-text-primary'}`}>{item.name}</button>)}<button onClick={() => navigate('contact')} className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-accent-gold/30 py-3 text-sm text-accent-gold"><Terminal className="w-4 h-4" /> Contact us</button></div></nav>}
    </header>
  );
};
