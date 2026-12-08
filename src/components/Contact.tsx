import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { ScholarIcon, LinkedInIcon, SintaIcon, ScopusIcon, OrcidIcon } from './BrandIcons';
import { LINKS } from '@/data/content';

const COLLAB_TYPES = [
  'Kolaborasi riset',
  'Publikasi bersama',
  'Hilirisasi / proyek UMKM',
  'Undangan bicara / seminar',
  'Lainnya',
];

const PROFILES = [
  { icon: ScholarIcon, name: 'Google Scholar', href: LINKS.scholar },
  { icon: LinkedInIcon, name: 'LinkedIn', href: LINKS.linkedin },
  { icon: SintaIcon, name: 'SINTA', href: LINKS.sinta },
  { icon: ScopusIcon, name: 'Scopus', href: LINKS.scopus },
  { icon: OrcidIcon, name: 'ORCID', href: LINKS.orcid },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState(COLLAB_TYPES[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Kolaborasi] ${type} — ${name || 'Tanpa nama'}`
    );
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\nJenis kolaborasi: ${type}\n\nPesan:\n${message}`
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
              KONTAK & KOLABORASI
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Ajak kolaborasi
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-navy-muted">
              Terbuka untuk kolaborasi riset, publikasi bersama, hilirisasi,
              maupun undangan berbicara. Sampaikan ide Anda—kita diskusikan.
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-surface p-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                  Email kampus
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
                Profil akademik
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
                  Nama
                </label>
                <input
                  id="nama"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap"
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
                  placeholder="nama@email.com"
                  className={`mt-2 ${inputCls}`}
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="jenis"
                className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
              >
                Jenis kolaborasi
              </label>
              <select
                id="jenis"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={`mt-2 ${inputCls}`}
              >
                {COLLAB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="pesan"
                className="block text-xs font-bold uppercase tracking-wider text-navy-muted"
              >
                Pesan
              </label>
              <textarea
                id="pesan"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan ide atau rencana kolaborasi Anda..."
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
                  Draf email dibuka di aplikasi email Anda
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden />
                  Kirim Pesan
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-navy-muted">
              Tombol ini akan membuka aplikasi email Anda dengan pesan yang
              sudah tersusun, ditujukan ke email kampus.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
