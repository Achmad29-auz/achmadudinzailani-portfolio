import { ExternalLink, BadgeCheck } from 'lucide-react';
import { ScholarIcon } from './BrandIcons';
import { LINKS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';

type Publication = {
  title: string;
  year: string;
  venue: string;
  doi?: string;
  impact: string;
  note?: string;
};

const PUBLICATIONS: Publication[] = [
  {
    title:
      'Academic Chatbot for Campus Information Services Using Retrieval-Augmented Generation',
    year: '2026',
    venue: 'Sinkron',
    doi: LINKS.doiRag,
    impact: 'Layanan kampus transparan berbasis sumber.',
  },
  {
    title:
      'Warm-Started Variational Quantum Optimization for Accelerating Deep Model Training under Compute Constraints',
    year: '2026',
    venue: 'JQAI (kolaborasi UMS)',
    doi: LINKS.doiJqai,
    impact: 'AI hemat komputasi.',
  },
  {
    title:
      'Designing a Culturally Adaptive Information Framework for Anxiety Disorders',
    year: '2025',
    venue: 'JADS (afiliasi UMS)',
    impact: 'AI kesehatan mental adaptif budaya.',
  },
  {
    title:
      'E-business adoption models in organizational contexts on the TAM extended model',
    year: '2020',
    venue: 'CITSM / IEEE',
    impact: '45 sitasi.',
  },
  {
    title:
      'Analisis sentimen Pemilu Indonesia 2024 dari Twitter menggunakan Python',
    year: '2023',
    venue: '—',
    impact: '57 sitasi.',
  },
  {
    title:
      'Penerapan Random Forest untuk penentuan kelayakan pemberian kredit koperasi',
    year: '2020',
    venue: '—',
    impact: '63 sitasi.',
  },
];

function PublicationCard({ pub, index }: { pub: Publication; index: number }) {
  const { t } = useLang();
  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-bold text-brand">
          {pub.year}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
          {t.publications.verified}
        </span>
      </div>
      <h3 className="mt-4 text-base font-bold leading-snug text-navy">
        {pub.title}
      </h3>
      <p className="mt-2 text-xs font-medium text-navy-muted">{pub.venue}</p>
      {pub.doi && (
        <a
          href={pub.doi}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-ember transition-colors"
        >
          DOI: {pub.doi.replace('https://doi.org/', '')}
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      )}
      <p className="mt-3 text-sm text-navy-muted">
        <span className="font-semibold text-navy">{t.publications.impactLabel} </span>
        {t.publications.impacts[index] ?? pub.impact}
      </p>
    </article>
  );
}

export default function Publications() {
  const { t } = useLang();
  return (
    <section id="publikasi" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{t.publications.eyebrow}</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.publications.title}
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLICATIONS.map((pub, i) => (
            <PublicationCard key={pub.title} pub={pub} index={i} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={LINKS.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand/10"
          >
            {t.publications.viewAll}
            <ScholarIcon className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
