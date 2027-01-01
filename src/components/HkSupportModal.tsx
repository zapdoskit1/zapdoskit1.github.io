import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { HK_SUPPORT } from '../data/profile';
import { HkLocalIcon } from './BrandIcons';

interface HkSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal displaying Hong Kong local support details (FPS ID copy + PayMe PayLink).
 */
export function HkSupportModal({ isOpen, onClose }: HkSupportModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleCopyFps() {
    try {
      await navigator.clipboard.writeText(HK_SUPPORT.fpsId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; user can still select text manually.
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hk-support-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-700/90 bg-slate-900 p-6 shadow-2xl shadow-slate-950/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <HkLocalIcon className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <h2
                id="hk-support-title"
                className="text-lg font-semibold text-white"
              >
                {HK_SUPPORT.title}
              </h2>
              <p className="text-xs text-slate-400">{HK_SUPPORT.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              FPS (轉數快)
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="font-mono text-base font-semibold tracking-wide text-slate-100 select-all">
                {HK_SUPPORT.fpsId}
              </span>
              <button
                type="button"
                onClick={handleCopyFps}
                className="cursor-pointer rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-500/25 focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                {copied ? 'Copied!' : 'Copy FPS ID'}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              PayMe (HSBC)
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="truncate text-sm text-slate-300">
                {HK_SUPPORT.paymeLabel}
              </span>
              <a
                href={HK_SUPPORT.paymeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/25 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                Open PayMe &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
