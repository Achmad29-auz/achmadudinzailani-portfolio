import { useLang } from '@/i18n/LanguageContext';
import { ResearchFlow } from './FlowDiagrams';

export default function Research() {
  const { t } = useLang();
  const longDesc = t.research.titles
    .map((title, i) => `${title}: ${t.research.cards[i].desc}`)
    .join(' ');
  return (
    <section id="riset" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{t.research.eyebrow}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.research.title}
        </h2>

        <figure className="mx-auto mt-10 max-w-2xl">
          <div className="telkom-cover rounded-3xl border border-brand-100 p-4 shadow-[0_28px_60px_-28px_rgba(56,10,14,0.45)] sm:p-6">
            <ResearchFlow
              titles={t.research.titles}
              title={t.research.title}
              descId="riset-infografik-desc"
              pauseLabel={t.impact.flowPause}
              playLabel={t.impact.flowPlay}
            />
          </div>
          <figcaption id="riset-infografik-desc" className="sr-only">
            {longDesc}
          </figcaption>
        </figure>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {t.research.cards.flatMap((card) => card.tags).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-brand/15 bg-brand/5 px-3 py-1 text-[11px] font-semibold text-brand-800"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
