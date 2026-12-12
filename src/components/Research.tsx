import { useLang } from '@/i18n/LanguageContext';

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
          <img
            src={`${import.meta.env.BASE_URL}images/sketch-riset.svg`}
            alt={t.research.title}
            width={1200}
            height={830}
            loading="lazy"
            decoding="async"
            aria-describedby="riset-infografik-desc"
            className="reveal w-full rounded-3xl border border-brand-100 shadow-[0_28px_60px_-28px_rgba(56,10,14,0.35)]"
          />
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
