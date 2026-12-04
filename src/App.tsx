import { useEffect, useState } from 'react';
import { Header } from './components/global/Header';
import { Footer } from './components/global/Footer';
import { WhatsAppButton } from './components/ui/WhatsAppButton';
import { Home } from './pages/Home';

const sections = ['home', 'about', 'services', 'portfolio', 'insights', 'contact'];

function sectionFromLocation() {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  const path = window.location.pathname.replace(/^\//, '').toLowerCase();
  const candidate = hash || path;
  return sections.includes(candidate) ? candidate : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(sectionFromLocation);

  const handlePageChange = (page: string) => {
    const section = sections.includes(page) ? page : 'home';
    setCurrentPage(section);
    const url = section === 'home' ? '/' : `/#${section}`;
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.pushState({}, '', url);
    }
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const syncLocation = () => {
      const section = sectionFromLocation();
      setCurrentPage(section);
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const initialSection = sectionFromLocation();
    if (initialSection !== 'home') {
      requestAnimationFrame(() => document.getElementById(initialSection)?.scrollIntoView());
    }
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
  }, []);

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary flex flex-col selection:bg-brand-primary selection:text-text-primary">
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
      <main className="flex-1">
        <Home setCurrentPage={handlePageChange} />
      </main>
      <Footer setCurrentPage={handlePageChange} />
      <WhatsAppButton />
    </div>
  );
}
