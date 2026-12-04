import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, BarChart3, Database, Download, FileText, Layers, Shield, Terminal, Zap, Globe2 } from 'lucide-react';
import { About } from './About';
import { Services } from './Services';
import { Portfolio } from './Portfolio';
import { Insights } from './Insights';
import { Contact } from './Contact';
import { AuditModal } from '../components/ui/AuditModal';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

const sectionHeading = (eyebrow: string, title: string, description: string) => (
  <div className="max-w-3xl mb-12 flex flex-col gap-4">
    <span className="font-mono text-xs text-accent-gold uppercase tracking-widest font-semibold">{eyebrow}</span>
    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary leading-tight">{title}</h2>
    <p className="text-text-secondary text-base leading-relaxed">{description}</p>
  </div>
);

export const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  const [isAuditOpen, setIsAuditOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <AuditModal isOpen={isAuditOpen} onClose={() => setIsAuditOpen(false)} />

      <section id="home" className="scroll-mt-24 relative min-h-[78vh] flex items-center py-20 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-primary/10 via-bg-dark to-bg-dark">
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-surface border border-border-custom">
              <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent-gold font-semibold">Technology consulting & system architecture</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-text-primary leading-[1.1]">
              Build better systems with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-accent-gold">Insight Forge.</span>
            </h1>
            <p className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-xl">
              We build custom web platforms, data dashboards, software applications, and automated business workflows—designed around the way your business works.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <button onClick={() => setIsAuditOpen(true)} className="px-6 py-3.5 rounded-lg font-display text-sm font-medium bg-brand-primary text-white hover:bg-brand-secondary transition-colors">
                <span className="inline-flex items-center gap-2"><Terminal className="w-4 h-4" /> Schedule a technology audit</span>
              </button>
              <button onClick={() => setCurrentPage('services')} className="px-6 py-3.5 rounded-lg font-display text-sm font-medium bg-bg-surface border border-border-custom text-text-primary hover:border-accent-gold transition-colors">
                Explore our services <ArrowDown className="inline ml-2 w-4 h-4" />
              </button>
            </div>
            <div className="w-full mt-5 pt-5 border-t border-border-custom/60">
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary block mb-3">Tools and technologies</span>
              <div className="flex flex-wrap gap-3 text-xs font-mono text-text-primary">
                {[['Snowflake', Database], ['Power BI', BarChart3], ['Python', Zap], ['PostgreSQL', Layers], ['AWS Cloud', Shield], ['React & TypeScript', Terminal]].map(([label, Icon]) => {
                  const TechIcon = Icon as React.ComponentType<{ className?: string }>;
                  return <span key={label as string} className="inline-flex items-center gap-2 rounded-lg border border-border-custom bg-bg-surface/70 px-3 py-2"><TechIcon className="w-4 h-4 text-accent-gold" />{label as string}</span>;
                })}
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-2xl border border-border-custom bg-bg-surface/70 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-custom pb-4 mb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">Systems overview</span>
              <span className="flex items-center gap-2 text-xs text-green-400"><span className="w-2 h-2 rounded-full bg-green-400" /> Online</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[['Data systems', 'Connected', Database], ['Automation', 'Running', Zap], ['Web platforms', 'Optimized', Globe2], ['Security', 'Protected', Shield]].map(([title, status, Icon]) => {
                const StatusIcon = Icon as React.ComponentType<{ className?: string }>;
                return <div key={title as string} className="rounded-xl bg-bg-dark border border-border-custom p-4"><StatusIcon className="w-5 h-5 text-brand-secondary mb-4" /><div className="text-sm font-medium">{title as string}</div><div className="text-xs text-text-secondary mt-1">{status as string}</div></div>;
              })}
            </div>
            <div className="mt-4 rounded-xl border border-border-custom bg-bg-dark p-4">
              <div className="flex justify-between text-xs text-text-secondary mb-3"><span>Delivery pipeline</span><span className="text-accent-gold">On track</span></div>
              <div className="h-2 rounded-full bg-border-custom overflow-hidden"><div className="h-full w-4/5 rounded-full bg-gradient-to-r from-brand-primary to-accent-gold" /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-surface/50 border-y border-border-custom py-7">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[[Shield, 'Secure by design'], [Zap, 'Automation that scales'], [Layers, 'Modern technology'], [Database, 'Data-led decisions']].map(([Icon, text]) => {
            const TrustIcon = Icon as React.ComponentType<{ className?: string }>;
            return <div key={text as string} className="flex items-center justify-center gap-3"><TrustIcon className="w-5 h-5 text-accent-gold" /><span className="text-sm text-text-secondary">{text as string}</span></div>;
          })}
        </div>
      </section>

      <section id="company-links" className="scroll-mt-24 py-20 max-w-7xl mx-auto px-6 w-full">
        {sectionHeading('Company links', 'Company Links', 'Visit our company link hub and browse or download the Insight Forge service catalogue.')}
        <div className="overflow-hidden rounded-2xl border border-border-custom bg-bg-surface shadow-2xl">
          <div className="flex items-center gap-3 border-b border-border-custom bg-[#101115] px-4 py-3">
            <div className="flex gap-1.5 shrink-0" aria-hidden="true"><span className="w-2.5 h-2.5 rounded-full bg-red-400/80" /><span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" /><span className="w-2.5 h-2.5 rounded-full bg-green-400/80" /></div>
            <div className="flex-1 truncate rounded-md border border-border-custom bg-bg-dark px-3 py-2 font-mono text-xs text-text-secondary">https://links.insight-forge.site/</div>
            <a href="https://links.insight-forge.site/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-3 py-2 text-xs font-medium text-white hover:bg-brand-secondary transition-colors">
              Open <ArrowUpRight className="w-3.5 h-3.5" /><span className="sr-only"> company links in a new tab</span>
            </a>
          </div>
          <div className="bg-[#0d0e11] p-5 sm:p-8 lg:p-10">
            <div className="mx-auto max-w-4xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-primary/30 bg-brand-primary/10"><Globe2 className="h-5 w-5 text-brand-secondary" /></div>
                <div><p className="font-display text-lg font-semibold text-text-primary">Insight Forge resources</p><p className="text-xs text-text-secondary">Company links and service information</p></div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col justify-between gap-5 rounded-xl border border-border-custom bg-bg-surface p-5 sm:p-6">
                  <div><span className="font-mono text-[10px] uppercase tracking-widest text-accent-gold">Company link hub</span><h3 className="mt-2 font-display text-lg font-semibold text-text-primary">All our important links</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">Visit the Insight Forge link hub for our company profiles and shared resources.</p></div>
                  <a href="https://links.insight-forge.site/" target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-lg border border-border-custom px-4 py-2.5 text-sm text-text-primary hover:border-accent-gold transition-colors">Browse company links <ArrowUpRight className="h-4 w-4" /></a>
                </div>
                <div className="flex flex-col justify-between gap-5 rounded-xl border border-brand-primary/30 bg-gradient-to-br from-brand-primary/10 via-bg-surface to-bg-surface p-5 sm:p-6">
                  <div><span className="font-mono text-[10px] uppercase tracking-widest text-accent-gold">Service catalogue</span><h3 className="mt-2 flex items-center gap-2 font-display text-lg font-semibold text-text-primary"><FileText className="h-5 w-5 text-brand-secondary" />Insight Forge Service Catalogue</h3><p className="mt-2 text-sm leading-relaxed text-text-secondary">Explore our services and company information in the catalogue PDF.</p></div>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://links.insight-forge.site/Insight-Forge-Service-Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-secondary transition-colors"><FileText className="h-4 w-4" />View catalogue</a>
                    <a href="https://links.insight-forge.site/Insight-Forge-Service-Catalogue.pdf" download="Insight-Forge-Service-Catalogue.pdf" className="inline-flex items-center gap-2 rounded-lg border border-border-custom px-4 py-2.5 text-sm text-text-primary hover:border-accent-gold transition-colors"><Download className="h-4 w-4" />Download PDF</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border-custom px-5 py-4">
            <p className="text-xs text-text-secondary">Open the link hub or view and download the service catalogue PDF.</p>
            <a href="https://links.insight-forge.site/Insight-Forge-Service-Catalogue.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent-gold hover:text-white transition-colors">View service catalogue <ArrowUpRight className="w-4 h-4" /></a>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-border-custom/70"><div className="max-w-7xl mx-auto px-6 pt-16">{sectionHeading('The partnership', 'Senior expertise, working directly with you', 'Meet the people behind Insight Forge and learn how we approach every engagement.')}</div><About setCurrentPage={setCurrentPage} /></section>
      <section id="services" className="scroll-mt-24 border-t border-border-custom/70"><Services /></section>
      <section id="portfolio" className="scroll-mt-24 border-t border-border-custom/70"><Portfolio /></section>
      <section id="insights" className="scroll-mt-24 border-t border-border-custom/70"><Insights /></section>
      <section id="contact" className="scroll-mt-24 border-t border-border-custom/70"><Contact /></section>
    </div>
  );
};
