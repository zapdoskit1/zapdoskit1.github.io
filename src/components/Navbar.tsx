import { PROFILE } from '../data/profile';

export type PageRoute = 'home' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: readonly { id: PageRoute; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#/' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

/**
 * Top navigation bar switching between Home and Contact views.
 */
export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="text-sm font-semibold tracking-tight text-white transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 sm:text-base"
        >
          {PROFILE.name}
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={
                  isActive
                    ? 'rounded-lg border border-sky-500/30 bg-sky-500/15 px-3 py-1.5 text-sm font-medium text-sky-300'
                    : 'rounded-lg border border-transparent px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400'
                }
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
