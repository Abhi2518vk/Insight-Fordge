import React from 'react';
import { GitBranch, Mail, MessageSquare, Phone, Shield } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => (
  <footer className="bg-bg-dark border-t border-border-custom pt-14 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div className="flex flex-col gap-4">
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-3 text-left">
            <span className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-custom bg-bg-surface"><Shield className="w-5 h-5 text-brand-primary" /></span>
            <span className="flex flex-col"><span className="font-display font-semibold text-text-primary">INSIGHT FORGE</span><span className="font-mono text-[9px] text-accent-gold uppercase">System engineers</span></span>
          </button>
          <p className="text-text-secondary text-sm leading-relaxed">Custom software, analytics, and technology consulting for growing teams.</p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display font-medium text-text-primary text-sm tracking-wider uppercase">Explore</h2>
          {['about', 'services', 'portfolio', 'insights'].map(page => <button key={page} onClick={() => setCurrentPage(page)} className="text-left text-text-secondary hover:text-accent-gold text-sm capitalize transition-colors">{page}</button>)}
          <button onClick={() => setCurrentPage('contact')} className="text-left text-text-secondary hover:text-accent-gold text-sm transition-colors">Contact</button>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display font-medium text-text-primary text-sm tracking-wider uppercase">Company links</h2>
          <a href="https://links.insight-forge.site/" target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-accent-gold transition-colors">View company links ↗</a>
          <a href="https://links.insight-forge.site/Insight-Forge-Service-Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary hover:text-accent-gold transition-colors">Service catalogue PDF ↗</a>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display font-medium text-text-primary text-sm tracking-wider uppercase">Get in touch</h2>
          <a href="mailto:site.insightforge@gmail.com" className="flex items-center gap-3 text-text-secondary hover:text-text-primary text-sm"><Mail className="w-4 h-4 text-brand-primary" />site.insightforge@gmail.com</a>
          <a href="tel:+918891525552" className="flex items-center gap-3 text-text-secondary hover:text-text-primary text-sm"><Phone className="w-4 h-4 text-brand-primary" />+91 8891 525 552</a>
          <a href="https://www.instagram.com/insightforge.site/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-text-secondary hover:text-accent-gold text-sm transition-colors">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 text-brand-primary fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" className="fill-current stroke-none" /></svg>
            Instagram: @insightforge.site
          </a>
          <span className="flex items-center gap-3 text-text-secondary text-sm"><MessageSquare className="w-4 h-4 text-brand-primary" />WhatsApp enabled</span>
        </div>
      </div>
      <div className="border-t border-border-custom/50 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-text-secondary font-mono">&copy; {new Date().getFullYear()} Insight Forge. All rights reserved.</p>
        <div className="flex items-center gap-2 text-xs text-text-secondary font-mono"><GitBranch className="w-4 h-4 text-accent-gold" /><span>Built for reliable delivery</span></div>
      </div>
    </div>
  </footer>
);
