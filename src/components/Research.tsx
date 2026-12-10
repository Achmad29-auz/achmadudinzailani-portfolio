import { Landmark, HeartPulse, Store } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

const META = [{ icon: Landmark }, { icon: HeartPulse }, { icon: Store }];

export default function Research() {
  const { t } = useLang();
  return (
    <section id="riset" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{t.research.eyebrow}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.research.title}
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {META.map(({ icon: Icon }, i) => {
            const card = t.research.cards[i];
            const title = t.research.titles[i];
            return (
              <article
                key={title}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-navy">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-muted">
                  {card.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-navy-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
