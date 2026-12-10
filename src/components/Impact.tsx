import { MessageSquareText, LayoutTemplate, HeartHandshake, Bot } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

const PROJECTS = [
  { icon: MessageSquareText, name: 'TanyaKampus' },
  { icon: LayoutTemplate, name: 'LayananCerdas' },
  { icon: HeartHandshake, name: 'SahabatTenang-ID/MY' },
  { icon: Bot, name: 'UMKM Co-Pilot' },
];

export default function Impact() {
  const { t } = useLang();
  return (
    <section id="dampak" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          {t.impact.eyebrow}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.impact.title}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map(({ icon: Icon, name }, i) => {
            const desc = t.impact.descs[i];
            const tag = t.impact.tags[i];
            return (
              <article
                key={name}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-600 text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  {tag === t.impact.tags[2] ? (
                    <span className="rounded-full bg-ember-soft border border-ember/25 px-3 py-1 text-[11px] font-bold text-ember">
                      {tag}
                    </span>
                  ) : (
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold text-navy-muted">
                      {tag}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-muted">{desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
