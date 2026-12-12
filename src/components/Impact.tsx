import { useLang } from '@/i18n/LanguageContext';
import { ImpactFlow } from './FlowDiagrams';

const PROJECTS = ['TanyaKampus', 'LayananCerdas', 'SahabatTenang-ID/MY', 'UMKM Co-Pilot'];

export default function Impact() {
  const { t } = useLang();
  const longDesc = PROJECTS.map((name, i) => `${name}: ${t.impact.descs[i]}`).join(' ');
  return (
    <section id="dampak" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{t.impact.eyebrow}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.impact.title}
        </h2>

        <figure className="mx-auto mt-10 max-w-3xl">
          <div className="telkom-cover rounded-3xl border border-brand-100 p-4 shadow-[0_28px_60px_-28px_rgba(56,10,14,0.45)] sm:p-6">
            <ImpactFlow
              labels={{
                research: t.impact.flowResearch,
                prototype: t.impact.flowPrototype,
                validation: t.impact.flowValidation,
                downstream: t.impact.flowDownstream,
              }}
              title={t.impact.title}
              descId="dampak-infografik-desc"
              pauseLabel={t.impact.flowPause}
              playLabel={t.impact.flowPlay}
            />
          </div>
          <figcaption id="dampak-infografik-desc" className="sr-only">
            {longDesc}
          </figcaption>
        </figure>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {t.impact.tags.map((tag, i) => (
            <span
              key={tag}
              className={
                i === 2
                  ? 'rounded-full border border-ember/25 bg-ember-soft px-3 py-1 text-[11px] font-bold text-ember'
                  : 'rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold text-navy-muted'
              }
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
