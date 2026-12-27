import avatarImg from '../assets/avatar_circle_192x192.jpg';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import { SocialIcon } from './BrandIcons';
import { PartyParrotBanner } from './PartyParrotBanner';
import { SupportDropdown } from './SupportDropdown';

/**
 * Hero header featuring the profile banner, circular avatar, identity, bio, and external links.
 */
export function ProfileHeader() {
  return (
    <header className="relative z-10 rounded-2xl border border-slate-800/90 bg-slate-900/70 shadow-xl shadow-slate-950/50 backdrop-blur-sm">
      <div className="overflow-hidden rounded-t-2xl">
        <PartyParrotBanner />
      </div>

      <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="-mt-12 mb-4 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
          <img
            src={avatarImg}
            alt="Vincent Tang circular avatar"
            width={192}
            height={192}
            className="h-24 w-24 rounded-full border-2 border-sky-400/50 bg-slate-900 object-cover ring-4 ring-slate-950 sm:h-28 sm:w-28"
          />

          <nav aria-label="Social links" className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/60 hover:bg-slate-800 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <SocialIcon icon={link.icon} />
                <span>{link.label}</span>
              </a>
            ))}
            <SupportDropdown />
          </nav>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {PROFILE.name}
            </h1>
            <span className="font-mono text-sm font-medium text-sky-400 sm:text-base">
              ({PROFILE.handle})
            </span>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            {PROFILE.bio}
          </p>

          <p className="text-xs font-medium text-slate-400 sm:text-sm">
            {PROFILE.location} &middot; {PROFILE.languages}
          </p>
        </div>
      </div>
    </header>
  );
}
