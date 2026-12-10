import { Cpu, GraduationCap, Users, Handshake, ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

const TOPICS = [
  'Machine Learning',
  'Software Engineering',
  'Human-Computer Interaction (HCI)',
  'Data & AI',
];

const PRINCIPLE_ICONS = [Cpu, Handshake];

export default function Teaching() {
  const { t } = useLang();
  return (
    <section id="pengajaran" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          {t.teaching.eyebrow}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.teaching.title}
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="text-lg font-bold text-navy">{t.teaching.topicsTitle}</h3>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {TOPICS.map((topic) => (
                <li
                  key={topic}
                  className="rounded-xl bg-surface-strong border border-brand/10 px-4 py-3 text-sm font-semibold text-navy"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember/10 text-ember">
                <Users className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="text-lg font-bold text-navy">{t.teaching.mentoringTitle}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-3">
              {t.teaching.mentoring.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-ember-soft border border-ember/20 px-4 py-2 text-sm font-semibold text-ember"
                >
                  {m}
                </li>
              ))}
            </ul>
            <a
              href="#pembimbingan"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition hover:gap-2.5"
            >
              {t.teaching.openPlatform}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-2 text-xs leading-relaxed text-navy-muted">
              {t.teaching.mentoringNote}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {t.teaching.principles.map((p, i) => {
            const Icon = PRINCIPLE_ICONS[i] ?? Cpu;
            return (
              <div
                key={p.title}
                className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy/5 text-navy">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-navy">{p.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
