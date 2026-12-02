import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeProvider';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero/Hero';
import { About } from './components/sections/About/About';
import { Skills } from './components/sections/Skills/Skills';
import { Projects } from './components/sections/Projects/Projects';
import { Experience } from './components/sections/Experience/Experience';
import { Contact } from './components/sections/Contact/Contact';
import { Footer } from './components/layout/Footer';
import { LearningProjectsPage } from './components/pages/LearningProjectsPage';
import { ScrollTrigger } from './lib/gsap';

type PageView = 'home' | 'learning-projects';

function getViewFromLocation(): PageView {
  if (window.location.hash === '#learning-projects' || window.location.pathname === '/learning-projects') {
    return 'learning-projects';
  }
  return 'home';
}

export default function App() {
  const [view, setView] = useState<PageView>(getViewFromLocation);

  useEffect(() => {
    const syncView = () => setView(getViewFromLocation());
    window.addEventListener('hashchange', syncView);
    window.addEventListener('popstate', syncView);
    return () => {
      window.removeEventListener('hashchange', syncView);
      window.removeEventListener('popstate', syncView);
    };
  }, []);

  // Ensure initial deep-link hash (e.g. /#skills) scrolls to target after React mounts
  useEffect(() => {
    if (view !== 'home') return;
    const hash = window.location.hash;
    if (!hash || hash === '#') return;

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [view]);

  const openLearningProjects = () => {
    window.location.hash = 'learning-projects';
    setView('learning-projects');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateToHome = (sectionHash?: string) => {
    if (view !== 'home') {
      window.history.pushState(null, '', sectionHash || '#');
      setView('home');
      setTimeout(() => {
        ScrollTrigger.refresh();
        if (sectionHash && sectionHash !== '#') {
          const el = document.querySelector(sectionHash);
          el?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 80);
    } else if (sectionHash && sectionHash !== '#') {
      if (window.location.hash !== sectionHash) {
        window.history.pushState(null, '', sectionHash);
      }
      const el = document.querySelector(sectionHash);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F9FAFB] text-neutral-900 dark:bg-[#0B0C10] dark:text-white transition-colors duration-300 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950">
        {/* Navigation (Desktop & Mobile Drawer) */}
        <Navbar onNavigate={navigateToHome} />

        {/* Main Content */}
        <main>
          {view === 'learning-projects' ? (
            <LearningProjectsPage onBack={() => navigateToHome('#projects')} />
          ) : (
            <>
              <Hero />
              <About />
              <Skills />
              <Projects onOpenLearningProjects={openLearningProjects} />
              <Experience />
              <Contact />
            </>
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={navigateToHome} />
      </div>
    </ThemeProvider>
  );
}
