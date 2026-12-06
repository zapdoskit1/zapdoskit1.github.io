import { CORE_TECH_STACK, SITE_TECH_STACK } from '../data/profile';

/**
 * Displays primary backend engineering technologies and the web stack used to build this site.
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

      <div className="mt-4 space-y-5">
        <div>
          <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Core Engineering
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {CORE_TECH_STACK.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Built This Site With
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {SITE_TECH_STACK.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-1.5 text-sm font-medium text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
