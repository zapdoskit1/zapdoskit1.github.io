import { useEffect, useRef, useState } from 'react';
import { HK_SUPPORT, SUPPORT_LINKS } from '../data/profile';
import { HeartIcon, HkLocalIcon, SupportIcon } from './BrandIcons';
import { HkSupportModal } from './HkSupportModal';

/**
 * Dropdown button consolidating sponsorship and tipping links (GitHub Sponsors & Ko-fi).
 */
export function SupportDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHkModalOpen, setIsHkModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-sky-500/40 bg-sky-500/15 px-3.5 py-2 text-sm font-medium text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-500/25 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        <HeartIcon />
        <span>Support</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Support options"
          className="absolute left-0 z-20 mt-2 w-60 rounded-xl border border-slate-700/90 bg-slate-900 p-1.5 shadow-xl shadow-slate-950/70 sm:right-0 sm:left-auto"
        >
          {SUPPORT_LINKS.map((link) => (
            <a
              key={link.label}
              role="menuitem"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-slate-800/90 focus-visible:bg-slate-800/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-400"
            >
              <span className="mt-0.5">
                <SupportIcon icon={link.icon} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium text-slate-100">
                  {link.label}
                </span>
                <span className="text-xs text-slate-400">
                  {link.description}
                </span>
              </span>
            </a>
          ))}

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setIsOpen(false);
              setIsHkModalOpen(true);
            }}
            className="flex w-full cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-slate-800/90 focus-visible:bg-slate-800/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-400"
          >
            <span className="mt-0.5">
              <HkLocalIcon />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-medium text-slate-100">
                {HK_SUPPORT.title}
              </span>
              <span className="text-xs text-slate-400">
                {HK_SUPPORT.subtitle}
              </span>
            </span>
          </button>
        </div>
      )}

      <HkSupportModal
        isOpen={isHkModalOpen}
        onClose={() => setIsHkModalOpen(false)}
      />
    </div>
  );
}
