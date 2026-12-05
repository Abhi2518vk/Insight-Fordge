import { useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Header } from './components/global/Header';
import { Footer } from './components/global/Footer';
import { WhatsAppButton } from './components/ui/WhatsAppButton';
import { SkylarkProject } from './components/SkylarkProject';
import { Home } from './pages/Home';

const sections = ['home', 'about', 'services', 'portfolio', 'insights', 'contact'];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [portfolioContainer, setPortfolioContainer] = useState<HTMLElement | null>(null);

  const handlePageChange = (page: string) => {
    const section = sections.includes(page) ? page : 'home';
    setCurrentPage(section);
    const url = section === 'home' ? '/' : `/#${section}`;
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.pushState({}, '', url);
    }
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.replaceState({}, '', '/');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const portfolio = document.getElementById('portfolio');
    const caseList = portfolio?.querySelector('.flex.flex-col.gap-16');
    if (!portfolio || !caseList?.parentElement) return;

    const projectSlot = document.createElement('div');
    projectSlot.className = 'portfolio-client-project mb-10';
    // Place Skylark immediately before the case studies, so it appears above Picko.
    caseList.parentElement.insertBefore(projectSlot, caseList);
    setPortfolioContainer(projectSlot);

    return () => {
      projectSlot.remove();
    };
  }, []);

  useEffect(() => {
    const syncLocation = () => {
      const section = sections.find(item => window.location.hash === `#${item}`) || 'home';
      setCurrentPage(section);
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  useEffect(() => {
    document.title = 'Insight Forge — Data, Software & Technology Consulting';
    const description = 'Insight Forge builds custom software, data analytics, and automated business workflows.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);

    // Give icon-only buttons a useful name for screen-reader users.
    document.querySelectorAll<HTMLButtonElement>('button:not([aria-label])').forEach(button => {
      if (button.textContent?.trim()) return;
      const iconName = button.querySelector('svg')?.getAttribute('class') || '';
      const label = button.type === 'submit'
        ? 'Submit form'
        : /menu/i.test(iconName)
          ? 'Open navigation menu'
          : /x|close/i.test(iconName)
            ? 'Close menu'
            : 'Open control';
      button.setAttribute('aria-label', label);
    });
  }, []);

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary flex flex-col selection:bg-brand-primary selection:text-text-primary">
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
      <main className="flex-1">
        <Home setCurrentPage={handlePageChange} />
      </main>
      {portfolioContainer && createPortal(<SkylarkProject />, portfolioContainer)}
      <Footer setCurrentPage={handlePageChange} />
      <WhatsAppButton />
    </div>
  );
}
