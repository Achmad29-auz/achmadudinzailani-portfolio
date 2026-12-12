import { useEffect, useState } from 'react';
import {
  Search,
  PenTool,
  Clapperboard,
  Code2,
  ShieldCheck,
  UserCheck,
  ChevronRight,
  Activity,
  MessageCircle,
} from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

type Agent = {
  code: string;
  icon: typeof Search;
  name: string;
  role: string;
  desc: string;
  out: string;
};

const AGENTS: Agent[] = [
  {
    code: 'A-01',
    icon: Search,
    name: 'Research Agent',
    role: 'Menjelajah sumber',
    desc: 'Menyaring Google Scholar, SINTA, dan Scopus, lalu menyusun ringkasan berbasis sitasi.',
    out: 'Ringkasan + sitasi',
  },
  {
    code: 'A-02',
    icon: PenTool,
    name: 'Content Agent',
    role: 'Menyusun naskah',
    desc: 'Mengubah temuan riset menjadi draf konten yang runtut sesuai gaya bahasa tim.',
    out: 'Draf naskah',
  },
  {
    code: 'A-03',
    icon: Clapperboard,
    name: 'Video Agent',
    role: 'Merancang visual',
    desc: 'Mencocokkan narasi dengan peta adegan, timing, dan penekanan kata kunci.',
    out: 'Peta visual 7 adegan',
  },
  {
    code: 'A-04',
    icon: Code2,
    name: 'Build Agent',
    role: 'Membangun aset',
    desc: 'Menulis kode situs, menjalankan typecheck/lint/build, dan menyiapkan aset.',
    out: 'Build hijau',
  },
  {
    code: 'A-05',
    icon: ShieldCheck,
    name: 'Review Agent',
    role: 'Memverifikasi',
    desc: 'Mengecek fakta, tautan DOI, dan konsistensi angka sebelum konten dipublikasikan.',
    out: 'Fakta terverifikasi',
  },
];

const VISIBLE_LINES = 4;

const LINE_TONES = ['text-white/40', 'text-white/55', 'text-white/70', 'text-white'];

export default function AgentTeam() {
  const { t } = useLang();
  const feed = t.agents.feed;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(
      () => setIdx((i) => (i + 1) % feed.length),
      2400,
    );
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lines = Array.from(
    { length: VISIBLE_LINES },
    (_, i) => feed[(idx + i) % feed.length],
  );

  return (
    <section id="agen" className="defer-render py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          {t.agents.eyebrow}
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.agents.title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">
          {t.agents.intro}
        </p>

        {/* Pipeline agent */}
        <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-stretch">
          {AGENTS.map(({ code, icon: Icon, name }, i) => (
            <div key={code} className="contents">
              <article className="group flex flex-1 flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-navy-muted">
                    {code}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-navy">{name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-brand">{t.agents.roles[i]}</p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-navy-muted">
                  {t.agents.descs[i]}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-navy-muted">
                  <ChevronRight
                    className="h-3 w-3 shrink-0 text-brand"
                    aria-hidden
                  />
                  {t.agents.outs[i]}
                </span>
              </article>
              {i < AGENTS.length - 1 && (
                <div
                  className="hidden shrink-0 items-center justify-center lg:flex"
                  aria-hidden
                >
                  <ChevronRight className="h-6 w-6 animate-pulse text-brand/60" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Human-in-the-loop */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border-2 border-dashed border-brand/40 bg-brand/5 p-5">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-white shadow-sm">
              <UserCheck className="h-6 w-6" aria-hidden />
            </span>
            <div className="flex-1">
              <p className="text-sm font-bold text-navy">
                {t.agents.humanTitle}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-navy-muted">
                <strong className="text-navy">Achmad Udin Zailani</strong>{' '}
                {t.agents.humanTextA}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {t.agents.statusActive}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-brand/15 pt-4 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold text-navy shadow-sm">
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
              {t.agents.waChip}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-brand/60" aria-hidden />
            <span className="rounded-full bg-white px-3 py-1.5 font-semibold text-navy shadow-sm">
              {t.agents.reviewChip}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-brand/60" aria-hidden />
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-700 shadow-sm">
              {t.agents.approvedChip}
            </span>
            <span className="ml-auto text-[11px] text-navy-muted">
              {t.agents.gateNote}
            </span>
          </div>
        </div>

        {/* Log aktivitas langsung */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-navy/80 bg-navy shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/90">
              <Activity className="h-3.5 w-3.5 animate-pulse text-brand" aria-hidden />
              {t.agents.logTitle}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-white/50">
              {t.agents.logStatus}
            </span>
          </div>
          <div
            className="space-y-1.5 px-5 py-4 font-mono text-xs leading-relaxed"
            role="log"
            aria-live="off"
          >
            {lines.map((line, i) => (
              <p key={`${i}-${line}`} className={LINE_TONES[i]}>
                <span className="text-brand">$</span> {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
