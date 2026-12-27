import { TECH_STACK_GROUPS, type TechStackGroup } from '../data/profile';

const ACCENT_STYLES: Record<TechStackGroup['accent'], string> = {
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
};

/**
 * Displays grouped backend engineering technologies.
 */
export function TechStackSection() {
  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7"
    >
      <h2
        id="tech-stack-heading"
        className="text-lg font-semibold tracking-tight text-white sm:text-xl"
      >
        Tech Stack
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {TECH_STACK_GROUPS.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-4"
          >
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {group.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${ACCENT_STYLES[group.accent]}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
