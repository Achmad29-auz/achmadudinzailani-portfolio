import { ArrowRight, Eye, ExternalLink, Sparkles } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

/**
 * Lab Next-us — seksi lab dengan pola platform riset modern (adopsi ATM dari
 * socialx.id: hero gradien + CTA ganda, proses bernomor, mockup browser,
 * kartu publikasi tanya-jawab, chip sumber/metode, strip statistik, CTA).
 * Seluruh konten, data, dan angka adalah milik lab sendiri.
 */
const DOIS = [
  'https://doi.org/10.33395/sinkron.v10i3.16088',
  'https://doi.org/10.63913/jqai.v1i3.20',
  'https://doi.org/10.47738/jads.v6i3.771',
];

function LogoMark() {
  return (
    <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
      <span className="h-[13px] w-[13px] rounded-[3px] bg-[#B6252A]" />
      <span className="h-[13px] w-[13px] rounded-[3px] bg-[#F5C542]" />
      <span className="h-[13px] w-[13px] rounded-[3px] bg-[#0F766E]" />
      <span className="h-[13px] w-[13px] rounded-[3px] bg-[#7C3AED]" />
    </span>
  );
}

const FIELD_LABELS: Record<string, [string, string, string]> = {
  id: ['Judul', 'Data', 'Metode'],
  en: ['Title', 'Data', 'Method'],
  ms: ['Tajuk', 'Data', 'Kaedah'],
};

export default function LabNextUs() {
  const { t, locale } = useLang();
  const lab = t.lab;
  const fl = FIELD_LABELS[locale] ?? FIELD_LABELS.id;

  return (
    <section id="lab-nextus" className="defer-render bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Logo + eyebrow */}
        <div className="flex items-center justify-center gap-2.5">
          <LogoMark />
          <span className="text-xl font-extrabold tracking-tight text-navy">
            Next-us <span className="bg-gradient-to-r from-fuchsia-600 to-violet-600 bg-clip-text text-transparent">Lab</span>
          </span>
        </div>
        <p className="mt-3 text-center text-[11px] font-bold tracking-[0.22em] text-fuchsia-600">{lab.eyebrow}</p>

        {/* Hero */}
        <h2 className="mx-auto mt-5 max-w-3xl text-center text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl">
          {lab.titleA}{' '}
          <span className="bg-gradient-to-r from-fuchsia-600 to-violet-600 bg-clip-text text-transparent">{lab.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-navy-muted sm:text-lg">{lab.sub}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#pembimbingan"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-600/25 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-600/50"
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
            {lab.ctaStart}
          </a>
          <a
            href="#publikasi"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-3.5 text-sm font-bold text-navy transition hover:border-fuchsia-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/40"
          >
            <Eye className="h-4 w-4" aria-hidden />
            {lab.ctaExamples}
          </a>
        </div>

        {/* Proses bernomor */}
        <h3 className="mt-16 text-center text-2xl font-extrabold tracking-tight text-navy">{lab.stepsTitle}</h3>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {lab.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col items-center text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-600 to-violet-600 text-base font-extrabold text-white shadow-md shadow-fuchsia-600/25">
                {i + 1}
              </span>
              <p className="mt-3 text-sm font-bold text-navy">{s.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-navy-muted">{s.desc}</p>
            </li>
          ))}
        </ol>

        {/* Mockup browser Pembimbingan */}
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl shadow-navy/5">
          <div className="flex items-center gap-3 border-b border-gray-100 bg-surface-strong px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate rounded-md bg-white px-3 py-1 font-mono text-[11px] text-navy-muted">
              achmad29-auz.github.io/achmadudinzailani-portfolio/#pembimbingan
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <p className="flex items-center gap-2 text-sm font-bold text-navy">
              <Sparkles className="h-4 w-4 text-fuchsia-600" aria-hidden />
              {lab.mockTitle}
            </p>
            <p className="mt-3 rounded-xl bg-surface px-4 py-3 text-sm italic leading-relaxed text-navy-muted">{lab.mockIde}</p>
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-3">
                <span className="text-sm font-semibold text-navy">Asisten Akademik Berbasis Dokumen Resmi</span>
                <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-navy-muted">54 {t.pm.fitWord}</span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border-2 border-fuchsia-500 bg-fuchsia-50 px-4 py-3">
                <span className="text-sm font-bold text-navy">Rancang Bangun Asisten Kampus Berbasis RAG</span>
                <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-fuchsia-700 shadow-sm">{lab.mockScore}</span>
              </div>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-2 text-xs font-bold text-white">
              {lab.mockBtn}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>
        </div>

        {/* Kartu publikasi */}
        <h3 className="mt-16 text-center text-2xl font-extrabold tracking-tight text-navy">{lab.pubsTitle}</h3>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-navy-muted">{lab.pubsSub}</p>
        <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {lab.pubs.map((p, i) => (
            <article
              key={p.title}
              className="flex w-[320px] shrink-0 snap-start flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:w-[360px]"
            >
              <p className="text-lg font-extrabold leading-snug text-navy">{p.q}</p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-muted">{fl[0]}</dt>
                  <dd className="mt-0.5 font-medium leading-snug text-navy">{p.title}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-muted">{fl[1]}</dt>
                  <dd className="mt-0.5 text-navy-muted">{p.data}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-navy-muted">{fl[2]}</dt>
                  <dd className="mt-0.5 text-navy-muted">{p.method}</dd>
                </div>
              </dl>
              <p className="mt-auto pt-5 text-xs font-semibold text-navy-muted">
                {p.venue}
                <a
                  href={DOIS[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 inline-flex items-center gap-1 font-bold text-fuchsia-700 transition hover:text-fuchsia-600"
                >
                  DOI <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              </p>
            </article>
          ))}
        </div>

        {/* Chip sumber & metode */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-extrabold text-navy">{lab.dataTitle}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {lab.dataChips.map((ch) => (
                <span key={ch} className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-bold text-navy shadow-sm">
                  {ch}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-navy">{lab.methodsTitle}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {lab.methodChips.map((ch) => (
                <span key={ch} className="rounded-full bg-fuchsia-50 px-3.5 py-1.5 text-xs font-bold text-fuchsia-700 ring-1 ring-inset ring-fuchsia-200">
                  {ch}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Statistik */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-gray-100 py-8 text-center lg:grid-cols-4">
          {lab.stats.map((s) => (
            <div key={s.l}>
              <dd className="bg-gradient-to-r from-fuchsia-600 to-violet-600 bg-clip-text text-4xl font-extrabold text-transparent">{s.v}</dd>
              <dt className="mt-1 text-xs font-semibold text-navy-muted">{s.l}</dt>
            </div>
          ))}
        </dl>

        {/* CTA */}
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-fuchsia-700 via-violet-700 to-indigo-800 px-6 py-12 text-center shadow-xl shadow-violet-700/20 sm:px-12">
          <h3 className="text-3xl font-extrabold tracking-tight text-white">{lab.ctaTitle}</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">{lab.ctaSub}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#pembimbingan" className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-violet-800 shadow transition hover:bg-fuchsia-50">
              {lab.ctaPrimary}
            </a>
            <a href="#publikasi" className="rounded-xl border border-white/50 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">
              {lab.ctaSecondary}
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-navy-muted/80">{lab.note}</p>
      </div>
    </section>
  );
}
