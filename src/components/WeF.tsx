import { Compass, Brain, Link2, RefreshCw, Building2 } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

const ICONS = [Brain, Compass, Link2, RefreshCw, Building2];

export default function WeF() {
  const { t } = useLang();
  return (
    <section id="wef" className="py-20 sm:py-24 bg-navy text-white relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-ember/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember-light">
          {t.wef.eyebrow}
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          {t.wef.titleA}{' '}
          <span className="text-white/50">{t.wef.titleB}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
          {t.wef.intro}
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.wef.agenda.map((a, i) => {
            const Icon = ICONS[i] ?? Compass;
            return (
              <div
                key={a.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-ember/20 text-ember-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-white">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{a.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
          <h3 className="text-sm font-bold uppercase tracking-widest text-ember-light">
            {t.wef.dimensionsTitle}
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {t.wef.dimensions.map((d, i) => (
              <div key={d.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember/20 text-ember-light text-sm font-extrabold">
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white">{d.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
