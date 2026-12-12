import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProfileHeader } from './components/ProfileHeader';
import { TechStackSection } from './components/TechStackSection';
import { PROFILE, SITE_CREDIT } from './data/profile';

export function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-sky-500/10 via-blue-500/5 to-transparent"
      />

      <div className="relative mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        <ProfileHeader />

        <main className="mt-6 space-y-6">
          <TechStackSection />
          <ExperienceSection />
          <EducationSection />
        </main>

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
