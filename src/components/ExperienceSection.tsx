import { EXPERIENCES } from '../data/profile';

/**
 * Displays work experience timeline entries.
 */
export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7"
    >
      <h2
        id="experience-heading"
        className="text-lg font-semibold tracking-tight text-white sm:text-xl"
      >
        Experience
      </h2>

      <div className="mt-5 space-y-6">
        {EXPERIENCES.map((exp, index) => (
          <article
            key={`${exp.company}-${exp.period}`}
            className={
              index > 0
                ? 'border-t border-slate-800/80 pt-6'
                : undefined
            }
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-sky-400">
                  {exp.company} ({exp.location})
                </p>
              </div>
              <p className="font-mono text-xs font-medium text-slate-400 sm:text-sm">
                {exp.period}
              </p>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {exp.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
