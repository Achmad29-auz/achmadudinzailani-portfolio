import { GraduationCap, TrendingUp } from 'lucide-react';
import { CITATIONS_PER_YEAR, LINKS } from '@/data/content';

const STATS = [
  { label: 'Sitasi', value: '396' },
  { label: 'h-index', value: '10' },
  { label: 'i10-index', value: '10' },
];

const MAX = Math.max(...CITATIONS_PER_YEAR.map((c) => c.count));

export default function Stats() {
  return (
    <section className="py-16 sm:py-20 bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-white/50">
              DAMPAK AKADEMIK
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Jejak riset dalam angka
            </h2>
          </div>
          <p className="text-xs text-white/50">
            Google Scholar · akses 2026-12-06
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="flex items-center gap-2 text-white/60">
                <GraduationCap className="h-4 w-4" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {s.label}
                </span>
              </div>
              <p className="mt-3 text-4xl font-extrabold tracking-tight">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex items-center gap-2 text-white/60">
            <TrendingUp className="h-4 w-4" aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Sitasi per tahun
            </span>
          </div>
          <div className="mt-6 flex items-end justify-between gap-2 sm:gap-3 h-40">
            {CITATIONS_PER_YEAR.map(({ year, count }) => (
              <div key={year} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-bold text-white/80">{count}</span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-ember/60 to-ember transition-all duration-500 min-h-[4px]"
                  style={{ height: `${Math.max((count / MAX) * 100, 3)}%` }}
                  role="img"
                  aria-label={`${year}: ${count} sitasi`}
                />
                <span className="text-[10px] sm:text-xs text-white/50">{year}</span>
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
            Lihat profil Google Scholar
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
