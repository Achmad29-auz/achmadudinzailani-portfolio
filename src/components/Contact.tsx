import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { ScholarIcon, LinkedInIcon, SintaIcon, ScopusIcon, OrcidIcon } from './BrandIcons';
import { LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

const PROFILES = [
  { icon: ScholarIcon, name: 'Google Scholar', href: LINKS.scholar },
  { icon: LinkedInIcon, name: 'LinkedIn', href: LINKS.linkedin },
  { icon: SintaIcon, name: 'SINTA', href: LINKS.sinta },
  { icon: ScopusIcon, name: 'Scopus', href: LINKS.scopus },
  { icon: OrcidIcon, name: 'ORCID', href: LINKS.orcid },
];

export default function Contact() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [typeIdx, setTypeIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const type = t.contact.types[typeIdx] ?? t.contact.types[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${t.contact.subjectPrefix} ${type} — ${name || t.contact.noName}`,
    );
    const body = encodeURIComponent(
      `${t.contact.bodyName}: ${name}\nEmail: ${email}\n${t.contact.bodyType}: ${type}\n\n${t.contact.bodyMessage}:\n${message}`,
    );
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls =
    'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-navy placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition';

  return (
    <section id="kontak" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs font-bold tracking-widest text-ember">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-navy-muted">
              {t.contact.intro}
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-surface p-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${LINKS.email}`}
                  className="mt-1 block break-all text-sm font-semibold text-brand hover:text-ember transition-colors"
                >
                  {LINKS.email}
                </a>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                {t.contact.profilesLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILES.map(({ icon: Icon, name: n, href }) => (
                  <a
                    key={n}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-brand/40 hover:text-brand"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    {n}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nama"
                  className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="nama"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePh}
                  className={`mt-2 ${inputCls}`}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPh}
                  className={`mt-2 ${inputCls}`}
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="jenis"
                className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
              >
                {t.contact.typeLabel}
              </label>
              <select
                id="jenis"
                value={typeIdx}
                onChange={(e) => setTypeIdx(Number(e.target.value))}
                className={`mt-2 ${inputCls}`}
              >
                {t.contact.types.map((ty, i) => (
                  <option key={ty} value={i}>
                    {ty}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="pesan"
                className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="pesan"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePh}
                className={`mt-2 resize-none ${inputCls}`}
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                  {t.contact.sent}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden />
                  {t.contact.submit}
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-navy-muted">
              {t.contact.note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
