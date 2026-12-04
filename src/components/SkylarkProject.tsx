import React from 'react';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { CardGlass } from './ui/CardGlass';

export const SkylarkProject: React.FC = () => (
  <section className="py-12 max-w-7xl mx-auto px-6 w-full" aria-labelledby="skylark-project-title">
    <CardGlass className="p-8 sm:p-10 border-brand-primary/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <span className="font-mono text-xs text-accent-gold uppercase tracking-widest">Latest client project</span>
          <h2 id="skylark-project-title" className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-text-primary">Skylark website</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-text-secondary">Designed and built a website for a client. Explore the live Skylark website to see the delivered digital presence.</p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <a href="https://www.skylark-sa.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-medium text-white hover:bg-brand-secondary transition-colors">
            <Globe2 className="h-4 w-4" /> View live website <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </CardGlass>
  </section>
);
