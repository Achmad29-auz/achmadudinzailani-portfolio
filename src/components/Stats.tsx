import { GraduationCap, TrendingUp, MoveRight } from 'lucide-react';
import { CITATIONS_PER_YEAR, LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

const MAX = Math.max(...CITATIONS_PER_YEAR.map((c) => c.count));

export default function Stats() {
  const { t } = useLang();
  const stats = [
    { label: t.stats.citations, value: '396' },
    { label: 'h-index', value: '10' },
    { label: 'i10-index', value: '10' },
  ];
  return (
    <section className="py-16 sm:py-20 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-white/50">
              {t.stats.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.stats.title}
            </h2>
          </div>
          <p className="text-xs text-white/50">{t.stats.access}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 border-l-4 border-l-gold bg-white/5 p-6 backdrop-blur"
            >
              <div className="flex items-center gap-2 text-white/60">
                <GraduationCap className="h-4 w-4" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {s.label}
                </span>
              </div>
              <p className="mt-3 font-display text-5xl font-semibold tracking-tight text-white">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-white/60">
              <TrendingUp className="h-4 w-4" aria-hidden />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {t.stats.perYear}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white/60">
              {CITATIONS_PER_YEAR[0].year}
              <MoveRight className="h-4 w-4 text-ember-light" aria-hidden />
              {CITATIONS_PER_YEAR[CITATIONS_PER_YEAR.length - 1].year}
            </span>
          </div>
          <div className="mt-6 flex items-end justify-between gap-2 sm:gap-3 h-40">
            {CITATIONS_PER_YEAR.map(({ year, count }) => (
              <div key={year} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-sm font-extrabold text-white/85">{count}</span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-brand-500/80 to-gold transition-all duration-500 min-h-[4px]"
                  style={{ height: `${Math.max((count / MAX) * 100, 3)}%` }}
                  role="img"
                  aria-label={`${year}: ${count} ${t.stats.citationsOf}`}
                />
                <span className="text-xs font-semibold text-white/55 sm:text-sm">{year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <a
            href={LINKS.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ember-light hover:text-white transition-colors"
          >
            {t.stats.viewProfile}
          </a>
        </div>
      </div>
    </section>
  );
}
