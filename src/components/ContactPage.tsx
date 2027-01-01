import { useState, type FormEvent } from 'react';
import {
  CONTACT_PAGE,
  HK_SUPPORT,
  SOCIAL_LINKS,
  SUPPORT_LINKS,
} from '../data/profile';
import { HkLocalIcon, SocialIcon, SupportIcon } from './BrandIcons';
import { HkSupportModal } from './HkSupportModal';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Dedicated Contact page with Web3Forms message form and direct social/support links.
 */
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isHkModalOpen, setIsHkModalOpen] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (botcheck) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(CONTACT_PAGE.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: CONTACT_PAGE.web3FormsAccessKey,
          name,
          email,
          subject: subject.trim() || `Portfolio message from ${name}`,
          message,
          botcheck,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again later.',
      );
    }
  }

  return (
    <div className="space-y-6">
      <section
        aria-labelledby="contact-heading"
        className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-8"
      >
        <h1
          id="contact-heading"
          className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          {CONTACT_PAGE.heading}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {CONTACT_PAGE.subheading}
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        <section
          aria-labelledby="contact-form-heading"
          className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7 lg:col-span-3"
        >
          <h2
            id="contact-form-heading"
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Send a Message
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
              >
                Subject <span className="text-slate-500">(Optional)</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What's this about?"
                className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="mt-1.5 w-full resize-y rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              >
                Thanks for reaching out! Your message has been sent.
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-sky-500/40 bg-sky-500/20 px-5 py-2.5 text-sm font-semibold text-sky-200 transition-colors hover:border-sky-400 hover:bg-sky-500/30 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </section>

        <aside
          aria-labelledby="direct-channels-heading"
          className="space-y-6 lg:col-span-2"
        >
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7">
            <h2
              id="direct-channels-heading"
              className="text-lg font-semibold tracking-tight text-white sm:text-xl"
            >
              Direct Channels
            </h2>

            <ul className="mt-4 space-y-2.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <SocialIcon icon={link.icon} />
                      <span>{link.label}</span>
                    </span>
                    <span aria-hidden="true" className="text-slate-500">
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-5 sm:p-7">
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Support
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-3 transition-colors hover:border-sky-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <span className="mt-0.5">
                      <SupportIcon icon={link.icon} />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-medium text-slate-200">
                        {link.label}
                      </span>
                      <span className="text-xs text-slate-400">
                        {link.description}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setIsHkModalOpen(true)}
                  className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-3 text-left transition-colors hover:border-sky-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span className="mt-0.5">
                    <HkLocalIcon />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-slate-200">
                      {HK_SUPPORT.title}
                    </span>
                    <span className="text-xs text-slate-400">
                      {HK_SUPPORT.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <HkSupportModal
        isOpen={isHkModalOpen}
        onClose={() => setIsHkModalOpen(false)}
      />
    </div>
  );
}
