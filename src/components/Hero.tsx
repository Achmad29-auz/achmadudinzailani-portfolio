import { ArrowUpRight, Brain, Building2, Globe, Linkedin, Mail, MapPin } from 'lucide-react';
import { ScholarIcon } from './BrandIcons';
import { LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

const PROFILE_LINKS = [
  { label: 'ORCID', href: LINKS.orcid },
  { label: 'Scopus', href: LINKS.scopus },
  { label: 'SINTA', href: LINKS.sinta },
];

export default function Hero() {
  const { t } = useLang();
  const quickFacts = [
    { icon: MapPin, label: t.hero.locLabel, value: t.hero.locValue },
    { icon: Building2, label: t.hero.campusLabel, value: t.hero.campusValue },
    { icon: Brain, label: t.hero.focusLabel, value: t.hero.focusValue },
    { icon: Globe, label: t.hero.collabLabel, value: t.hero.collabValue },
  ];

  return (
    <section id="hero" className="relative bg-surface">
      {/* Cover institusional Telkom */}
      <div className="telkom-cover relative h-44 overflow-hidden border-b-4 border-gold sm:h-52" aria-hidden />

      <div className="relative z-10 mx-auto -mt-24 max-w-6xl px-4 pb-16 sm:-mt-28 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
          {/* Kartu profil */}
          <article className="rounded-3xl border border-gray-200 bg-white px-6 pb-8 shadow-[0_24px_60px_-28px_rgba(56,10,14,0.35)] sm:px-8">
            <div className="-mt-10 flex items-start justify-between gap-4 sm:-mt-12">
              <img
                src={`${import.meta.env.BASE_URL}achmad-udin-zailani.jpg`}
                alt="Foto Achmad Udin Zailani"
                className="h-28 w-28 rounded-2xl object-cover object-[50%_18%] shadow-lg ring-4 ring-white sm:h-36 sm:w-36"
                width={144}
                height={144}
                fetchPriority="high"
                decoding="async"
              />
              <img
                src={`${import.meta.env.BASE_URL}logo-telkom-university-jakarta.png`}
                alt="Logo Telkom University Kampus Jakarta"
                className="mt-12 hidden h-11 w-auto shrink-0 sm:block sm:mt-16 sm:h-14"
                width={1200}
                height={493}
                loading="eager"
              />
            </div>

            <p className="mt-5 text-[11px] font-bold tracking-[0.18em] text-brand">{t.hero.eyebrow}</p>
            <h1 className="mt-2 text-4xl font-semibold leading-[1.08] tracking-tight text-navy sm:text-5xl">
              Achmad Udin Zailani
            </h1>
            <p className="mt-2 text-base font-semibold text-brand-800 sm:text-lg">{t.hero.role}</p>

            <p className="mt-5 max-w-2xl font-display text-xl leading-snug text-navy sm:text-2xl">
              {t.hero.titlePre}{' '}
              <span className="font-semibold text-brand-800">{t.hero.titleHighlight}</span>{' '}
              {t.hero.titlePost}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-muted">
              {t.hero.introBefore}{' '}
              <span className="font-semibold text-navy">Achmad Udin Zailani</span>
              {t.hero.introAfter}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {t.hero.ctaContact}
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:border-brand/40 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
                LinkedIn
              </a>
              <a
                href={LINKS.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:border-brand/40 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
              >
                <ScholarIcon className="h-4 w-4" aria-hidden />
                Google Scholar
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold">
              {PROFILE_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand underline-offset-4 transition hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-gray-100 pt-5">
              {t.hero.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-brand/15 bg-brand/5 px-3 py-1.5 text-xs font-semibold text-brand-800"
                >
                  {b}
                </span>
              ))}
            </div>
          </article>

          {/* Rel kredibilitas institusional */}
          <aside className="self-start rounded-3xl bg-navy p-6 text-white shadow-[0_24px_50px_-28px_rgba(46,13,21,0.6)] sm:p-7">
            <h2 className="font-display text-xl font-semibold">{t.hero.quickTitle}</h2>
            <div className="mt-2 h-[3px] w-12 rounded-full bg-gold" aria-hidden />
            <dl className="mt-5 space-y-4">
              {quickFacts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-soft">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-white/70">{label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold leading-snug text-white">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a
              href="#riset"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-soft underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              {t.hero.ctaResearch}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
