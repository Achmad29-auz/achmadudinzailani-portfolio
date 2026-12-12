import { Brain, Network, Users, Building2, Globe, BookOpen, Database, type LucideIcon } from 'lucide-react';
import { LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

const FOCUS = [
  { icon: Database, label: 'Software Engineering' },
  { icon: Network, label: 'Data Mining' },
  { icon: Brain, label: 'Machine Learning' },
  { icon: Users, label: 'Human-Computer Interaction' },
];

type Affiliation = {
  icon: LucideIcon;
  logo?: string;
  name: string;
  href: string | null;
};

const AFFILIATIONS: Affiliation[] = [
  {
    icon: Building2,
    logo: 'logo-telkom-university-jakarta-icon.png',
    name: 'Telkom University Jakarta',
    href: 'https://jakarta.telkomuniversity.ac.id/',
  },
  {
    icon: Users,
    name: 'KK Insight',
    href: LINKS.kkInsight,
  },
  {
    icon: Globe,
    name: 'AILO — Center of Excellence',
    href: LINKS.ailo,
  },
  {
    icon: BookOpen,
    name: 'Universiti Malaysia Sabah',
    href: null,
  },
];

export default function About() {
  const { t } = useLang();
  return (
    <section id="tentang" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{t.about.eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.about.title}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-base leading-relaxed text-navy-muted">
            <p>{t.about.p1}</p>
            <p>
              {t.about.p2before}{' '}
              <span className="font-semibold text-navy">{t.about.p2bold}</span>
              {t.about.p2after}
            </p>
            <p>
              {t.about.p3before}{' '}
              <span className="font-semibold text-navy">Insight</span>{' '}
              {t.about.p3mid}{' '}
              <span className="font-semibold text-navy">AILO</span>{' '}
              {t.about.p3mid2}{' '}
              <span className="font-semibold text-navy">Universiti Malaysia Sabah (UMS)</span>{' '}
              {t.about.p3after}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {FOCUS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/5 px-3 py-1.5 text-xs font-semibold text-brand"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {AFFILIATIONS.map(({ icon: Icon, logo, name, href }, i) => {
              const desc = t.about.affiliations[i];
              const Card = href ? 'a' : 'div';
              return (
                <Card
                  key={name}
                  {...(href
                    ? { href, target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group rounded-xl border border-gray-200 border-l-4 border-l-brand bg-white p-5 transition hover:border-brand/30 hover:bg-brand-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  <div className="flex items-start gap-4">
                    {logo ? (
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10">
                        <img
                          src={`${import.meta.env.BASE_URL}${logo}`}
                          alt={`Logo ${name}`}
                          className="h-7 w-auto object-contain"
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-bold text-navy group-hover:text-brand transition-colors">
                        {name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-navy-muted">
                        {desc}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
