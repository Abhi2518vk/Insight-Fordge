import React, { useState, useRef } from 'react';
import { CardGlass } from '../components/ui/CardGlass';
import { BadgeTech } from '../components/ui/BadgeTech';
import { CheckCircle2, Terminal, Zap, Layers } from 'lucide-react';

export const Services: React.FC = () => {
  const [activePillar, setActivePillar] = useState<'bi' | 'dev' | 'ai'>('bi');
  const tabsRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handlePillarClick = (pillarId: 'bi' | 'dev' | 'ai') => {
    setActivePillar(pillarId);
    window.setTimeout(() => {
      if (!tabsRef.current || !panelRef.current) return;
      const target = window.innerWidth < 768 ? panelRef.current : tabsRef.current;
      const offset = window.innerWidth < 768 ? 180 : 96;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }, 50);
  };

  const pillars = [
    {
      id: 'bi',
      title: 'Business Intelligence & Data Analytics',
      icon: <Layers className="w-10 h-10 text-brand-primary" />,
      tag: 'DATA ARCHITECTURE & SCHEMAS',
      desc: 'We engineer ultra-secure transactional ETL pipelines, high-performance dimensional data warehouses, and custom schema relational layouts (PostgreSQL, Snowflake, MySQL) designed to serve your business reliably.',
      details: [
        'Business Dashboard Engineering: Multi-tier interactive Power BI & Tableau dashboards, executive KPI portals, row-level secure dashboards, and self-service reporting portals.',
        'Sales & Financial Analysis: Highly-granular localized performance metrics, forecasting algorithms, automated monthly/quarterly trends, and operational margin reporting.',
        'Customer & Operational Analytics: Deep retention tracking models, cohort analysis pipelines, real-time logistics auditing, and stock-velocity indicators.',
        'Schema Optimization & SQL Tuning: Complete relational database normalization, custom SQL view indices, data migrations, and query latency auditing.'
      ],
      stack: ['Power BI', 'Tableau', 'SQL Tuning', 'Snowflake', 'BigQuery', 'PostgreSQL', 'Excel Automation']
    },
    {
      id: 'dev',
      title: 'Software & Digital Product Engineering',
      icon: <Terminal className="w-10 h-10 text-brand-secondary" />,
      tag: 'FLAGSHIP DIGITAL ENGINEERING',
      desc: 'We architect and build type-safe custom web portals, enterprise-grade admin interfaces, and performance-focused SaaS applications using modern web technologies.',
      details: [
        'Custom Web Applications: Performance-first frameworks using modern React & Next.js architectures with complete responsiveness.',
        'B2B Portals & Admin Suites: Client-facing document centers, custom transactional modules, and role-restricted dashboard consoles.',
        'Scalable API Infrastructure: Fast backend routing modules constructed on Node.js/TypeScript with OpenAPI schema compliance.',
        'Containerization & Cloud Ops: Reliable container deployments with zero-downtime CI/CD pipelines.'
      ],
      stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS Infrastructure']
    },
    {
      id: 'ai',
      title: 'AI & Business Automation',
      icon: <Zap className="w-10 h-10 text-accent-gold" />,
      tag: 'PROCESS AUTOMATION & INTEGRATION',
      desc: 'We connect CRM, ERP, and business systems with serverless workflows and webhooks to reduce repetitive manual work.',
      details: [
        'Intelligent Webhooks & API Integration: Secure synchronization pipelines linking Shopify, HubSpot, SAP, or proprietary databases.',
        'Serverless Automation Workflows: Scheduled Python validations, secure PDF generators, and invoice processors.',
        'Semantic Search & Agentic Logic: Vector embedding models, operational assistant interfaces, and automated notification engines.'
      ],
      stack: ['Python Automation', 'Pandas & NumPy', 'AWS Lambda', 'REST APIs', 'Webhooks', 'Azure Cloud']
    }
  ] as const;

  const currentPillar = pillars.find(p => p.id === activePillar) || pillars[0];

  return (
    <div className="py-20 max-w-7xl mx-auto px-6">
      <div className="max-w-3xl mb-16 flex flex-col gap-4">
        <span className="font-mono text-xs text-accent-gold uppercase tracking-widest font-semibold">Capabilities</span>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-text-primary leading-tight">Three Core Service Pillars. End-To-End System Execution.</h2>
        <p className="text-text-secondary text-base leading-relaxed">We build systems that streamline complex business operations. Select a pillar to review technical checklists, deliverables, and technology stacks.</p>
      </div>

      <div ref={tabsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {pillars.map((pillar) => {
          const isActive = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handlePillarClick(pillar.id)}
              className={`service-pillar-card p-10 md:p-12 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col gap-6 relative overflow-hidden ${isActive ? 'is-active bg-bg-surface border-brand-primary text-text-primary shadow-[0_6px_35px_rgba(79,70,229,0.22)] ring-1 ring-brand-primary/30' : 'bg-bg-surface/30 border-border-custom text-text-secondary hover:text-text-primary'}`}
            >
              <div className={`p-4 rounded-xl border w-fit ${isActive ? 'border-brand-primary/50 bg-bg-dark/80' : 'border-border-custom bg-bg-dark/20'}`}>{pillar.icon}</div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent-gold font-bold">{pillar.tag}</span>
                <span className="font-display font-bold text-lg sm:text-xl lg:text-2xl tracking-tight leading-snug">{pillar.title}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div ref={panelRef}>
        <CardGlass className="p-8 sm:p-14 border-brand-primary/20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10">
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs text-accent-gold uppercase tracking-widest font-bold">Selected Capability</span>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight leading-tight">{currentPillar.title}</h3>
              </div>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">{currentPillar.desc}</p>
              <div className="pt-8 border-t border-border-custom/50">
                <span className="font-mono text-[10px] text-text-secondary uppercase tracking-widest block mb-4 font-bold">Technologies We Deploy:</span>
                <div className="flex flex-wrap gap-2.5">{currentPillar.stack.map(tech => <BadgeTech key={tech}>{tech}</BadgeTech>)}</div>
              </div>
            </div>
            <div className="lg:col-span-7 bg-bg-dark/80 border border-border-custom/80 rounded-2xl p-8 sm:p-10 shadow-2xl">
              <h3 className="font-display font-bold text-sm text-text-primary uppercase tracking-wider mb-8 pb-3 border-b border-border-custom/50 flex items-center gap-2"><Terminal className="w-4 h-4 text-brand-primary" /><span>Core Architectural Milestones</span></h3>
              <ul className="flex flex-col gap-6">
                {currentPillar.details.map((item) => {
                  const [title, description] = item.split(': ');
                  return <li key={item} className="flex items-start gap-4 border-b border-border-custom/10 pb-5 last:border-0 last:pb-0"><CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" /><div className="flex flex-col gap-2"><span className="text-text-primary text-base font-bold tracking-wide">{title}</span><p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{description}</p></div></li>;
                })}
              </ul>
            </div>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};
