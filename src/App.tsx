import { useEffect, useState } from 'react';
import { ContactPage } from './components/ContactPage';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar, type PageRoute } from './components/Navbar';
import { ProfileHeader } from './components/ProfileHeader';
import { TechStackSection } from './components/TechStackSection';
import { PROFILE, SITE_CREDIT } from './data/profile';

function getRouteFromHash(): PageRoute {
  return window.location.hash === '#/contact' ? 'contact' : 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getRouteFromHash());
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function handleNavigate(page: PageRoute) {
    const targetHash = page === 'contact' ? '#/contact' : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-sky-500/10 via-blue-500/5 to-transparent"
      />

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="relative mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        {currentPage === 'home' ? (
          <>
            <ProfileHeader />

            <main className="mt-6 space-y-6">
              <TechStackSection />
              <ExperienceSection />
              <EducationSection />
            </main>
          </>
        ) : (
          <main>
            <ContactPage />
          </main>
        )}

        <footer className="mt-10 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500 sm:text-sm">
          <p>
            {PROFILE.name} ({PROFILE.handle}) &middot; {PROFILE.location}
          </p>
          <p className="mt-1.5 text-slate-400">{SITE_CREDIT}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
