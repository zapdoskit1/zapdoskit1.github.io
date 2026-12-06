import { EDUCATION } from '../data/profile';

/**
 * Displays academic background and honours.
 */
export function EducationSection() {
  return (
    <section
      aria-labelledby="education-heading"
      className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7"
    >
      <h2
        id="education-heading"
        className="text-lg font-semibold tracking-tight text-white sm:text-xl"
      >
        Education
      </h2>

      <div className="mt-4 space-y-4">
        {EDUCATION.map((edu) => (
          <article key={edu.institution} className="space-y-1">
            <h3 className="text-base font-semibold text-white sm:text-lg">
              {edu.institution}
            </h3>
            <p className="text-sm text-slate-300 sm:text-base">
              {edu.degree}
              <span className="ml-2 inline-block rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-300">
                {edu.honours}
              </span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
