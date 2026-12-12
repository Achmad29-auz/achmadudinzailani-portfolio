import { useState } from 'react';
import {
  FlaskConical,
  Store,
  GraduationCap,
  Handshake,
  Bot,
  Target,
  ShieldCheck,
  ExternalLink,
  BadgeCheck,
  HeartHandshake,
  UserCheck,
  RefreshCw,
  Map,
  Globe,
  Landmark,
  Building2,
  MapPin,
  Compass,
  Layers,
  Gauge,
} from 'lucide-react';
import {
  ROADMAP,
  ROADMAP_PILLARS,
  ROADMAP_GUARDRAILS,
  ROADMAP_KPIS,
  ALIGNMENT_LAYERS,
  SDG_GOALS,
  TREND_SOURCES,
  type MilestoneState,
  type RoadmapPillar,
  type RoadmapPillarId,
  type RoadmapYear,
} from '@/data/roadmap';
import { ROADMAP_LOCALES } from '@/data/roadmapLocales';
import { useLang } from '@/i18n/LanguageContext';

const PILLAR_ICON: Record<RoadmapPillarId, typeof FlaskConical> = {
  riset: FlaskConical,
  produk: Store,
  didik: GraduationCap,
  kolab: Handshake,
  platform: Bot,
};

const STATE_LABELS: Record<string, Record<MilestoneState, string>> = {
  id: { sudah: 'Sudah berjalan', berjalan: 'Sedang berjalan', target: 'Target' },
  ms: { sudah: 'Telah berjalan', berjalan: 'Sedang berjalan', target: 'Sasaran' },
  en: { sudah: 'Already underway', berjalan: 'In progress', target: 'Target' },
};

const STATE_CLS: Record<MilestoneState, string> = {
  sudah: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  berjalan: 'bg-amber-50 text-amber-700 border-amber-200',
  target: 'bg-gray-100 text-navy-muted border-gray-200',
};

const STATE_DOT: Record<MilestoneState, string> = {
  sudah: '#059669',
  berjalan: '#D97706',
  target: '#9CA3AF',
};

const GUARDRAIL_ICONS = [BadgeCheck, HeartHandshake, UserCheck, RefreshCw];
const LAYER_ICONS = [Globe, Landmark, Building2, MapPin, Compass, UserCheck];

function TimelineSvg({
  years,
  selected,
  onSelect,
  nowLabel,
  runningLabel,
  targetLabel,
  ariaLabel,
}: {
  years: RoadmapYear[];
  selected: number;
  onSelect: (year: number) => void;
  nowLabel: string;
  runningLabel: string;
  targetLabel: string;
  ariaLabel: string;
}) {
  const y = 116;
  const xs = years.map((_, i) => 84 + i * 188);

  return (
    <svg
      viewBox="0 0 920 208"
      className="w-full"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id="roadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          {years.map((yr, i) => (
            <stop
              key={yr.year}
              offset={`${(i / (years.length - 1)) * 100}%`}
              stopColor={yr.color}
            />
          ))}
        </linearGradient>
      </defs>
      <polygon points="84,58 74,74 94,74" fill="#B6252A" />
      <text
        x={84}
        y={48}
        textAnchor="middle"
        style={{ fontSize: 13, fontWeight: 800, fill: '#B6252A' }}
      >
        {nowLabel}
      </text>

      {years.slice(0, -1).map((yr, i) => (
        <rect
          key={yr.year}
          x={xs[i] + 30}
          y={y - 6}
          width={xs[i + 1] - xs[i] - 60}
          height={12}
          rx={6}
          fill="url(#roadGrad)"
          opacity={selected === yr.year || selected === years[i + 1].year ? 0.95 : 0.5}
        />
      ))}

      {/* garis alir beranimasi + mata panah arah waktu */}
      <line
        x1={xs[0]}
        x2={xs[xs.length - 1]}
        y1={y}
        y2={y}
        stroke="#FFFFFF"
        strokeWidth={3}
        opacity={0.85}
        className="flow-line"
      />
      {years.slice(0, -1).map((_, i) => {
        const mid = (xs[i] + xs[i + 1]) / 2;
        return (
          <polygon
            key={`arr-${i}`}
            points={`${mid + 10},${y} ${mid - 5},${y - 8} ${mid - 5},${y + 8}`}
            fill="#FFFFFF"
            opacity={0.9}
          />
        );
      })}

      {years.map((yr, i) => {
        const x = xs[i];
        const active = selected === yr.year;
        return (
          <g
            key={yr.year}
            onClick={() => onSelect(yr.year)}
            style={{ cursor: 'pointer' }}
          >
            <title>{`${yr.year} — ${yr.theme}`}</title>
            {active && (
              <circle
                cx={x}
                cy={y}
                r={39}
                fill="none"
                stroke={yr.color}
                strokeWidth={2}
                strokeDasharray="5 5"
                opacity={0.8}
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={30}
              fill={active ? yr.color : '#FFFFFF'}
              stroke={yr.color}
              strokeWidth={5}
            />
            <text
              x={x}
              y={y + 6}
              textAnchor="middle"
              style={{
                fontSize: 17,
                fontWeight: 800,
                fill: active ? '#FFFFFF' : '#2E0D15',
              }}
            >
              {yr.year}
            </text>
            <text
              x={x}
              y={y + 56}
              textAnchor="middle"
              style={{ fontSize: 15, fontWeight: 700, fill: yr.color }}
            >
              {yr.short}
            </text>
            <text
              x={x}
              y={y + 75}
              textAnchor="middle"
              style={{ fontSize: 12.5, fontWeight: 600, fill: '#6E5753' }}
            >
              {yr.year === 2026 ? runningLabel : targetLabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Roadmap() {
  const { t, locale } = useLang();
  const [selectedYear, setSelectedYear] = useState(2026);

  const loc = locale === 'id' ? undefined : ROADMAP_LOCALES[locale];
  const stateLabel = STATE_LABELS[locale] ?? STATE_LABELS.id;

  const pillars = ROADMAP_PILLARS.map((p, i) =>
    loc ? { ...p, label: loc.pillars[i] ?? p.label } : p,
  );
  const pillarById = Object.fromEntries(
    pillars.map((p) => [p.id, p]),
  ) as Record<RoadmapPillarId, RoadmapPillar>;

  const years: RoadmapYear[] = ROADMAP.map((y, yi) => {
    const ly = loc?.years[yi];
    if (!ly) return y;
    return {
      ...y,
      theme: ly.theme,
      short: ly.short,
      tagline: ly.tagline,
      milestones: y.milestones.map((m, mi) => ({ ...m, ...ly.milestones[mi] })),
    };
  });

  const alignment = ALIGNMENT_LAYERS.map((l, i) =>
    loc
      ? { ...l, title: loc.alignment[i].title, desc: loc.alignment[i].desc }
      : l,
  );

  const sdgs = SDG_GOALS.map((g, i) => {
    const lg = loc?.sdg[i];
    if (!lg) return g;
    return {
      ...g,
      contribution: lg.contribution,
      targets: g.targets.map((tg, ti) => ({
        ...tg,
        label: lg.targetLabels[ti] ?? tg.label,
      })),
    };
  });

  const kpis = ROADMAP_KPIS.map((k, i) => (loc ? { ...k, ...loc.kpis[i] } : k));
  const guardrails = ROADMAP_GUARDRAILS.map((g, i) =>
    loc ? { ...g, ...loc.guardrails[i] } : g,
  );

  const selected = years.find((r) => r.year === selectedYear) ?? years[0];

  const pillarCounts = pillars.map((p) => ({
    pillar: p,
    count: years.reduce(
      (s, y) => s + y.milestones.filter((m) => m.pillar === p.id).length,
      0,
    ),
  }));

  return (
    <section id="roadmap" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          {t.roadmapUi.eyebrow}
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {t.roadmapUi.title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">
          {t.roadmapUi.introBefore}{' '}
          <strong className="text-navy">{t.roadmapUi.introStrong}</strong>{' '}
          {t.roadmapUi.introMid}{' '}
          <strong className="text-navy">{t.roadmapUi.introStrong2}</strong>{' '}
          {t.roadmapUi.introAfter}
        </p>

        <figure className="mx-auto mt-10 max-w-xl">
          <img
            src={`${import.meta.env.BASE_URL}images/sketch-roadmap.png`}
            alt={t.roadmapUi.title}
            width={1000}
            height={1280}
            loading="lazy"
            className="w-full rounded-3xl border border-brand-100 shadow-[0_28px_60px_-28px_rgba(56,10,14,0.35)]"
          />
        </figure>

        <figure className="mx-auto mt-8 w-full max-w-6xl">
          <img
            src={`${import.meta.env.BASE_URL}images/sketch-matriks.png`}
            alt={t.roadmapUi.title}
            width={2100}
            height={1620}
            loading="lazy"
            className="w-full rounded-3xl border border-brand-100 shadow-[0_28px_60px_-28px_rgba(56,10,14,0.35)]"
          />
        </figure>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-surface p-4 shadow-sm sm:p-6">
          <TimelineSvg
            years={years}
            selected={selectedYear}
            onSelect={setSelectedYear}
            nowLabel={t.roadmapUi.nowLabel}
            runningLabel={t.roadmapUi.running}
            targetLabel={t.roadmapUi.targetWord}
            ariaLabel={t.roadmapUi.timelineAria}
          />

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {years.map((yr) => {
              const active = selectedYear === yr.year;
              return (
                <button
                  key={yr.year}
                  type="button"
                  onClick={() => setSelectedYear(yr.year)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'border border-gray-200 bg-white text-navy-muted hover:border-brand/40 hover:text-navy'
                  }`}
                  style={active ? { backgroundColor: yr.color } : undefined}
                >
                  <span className="font-mono">{yr.year}</span>
                  <span className="hidden sm:inline">{yr.theme}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] text-navy-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              {t.roadmapUi.legendRunning}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-600" aria-hidden />
              {t.roadmapUi.legendProgress}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gray-400" aria-hidden />
              {t.roadmapUi.legendTarget}
            </span>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              className="text-4xl font-extrabold tracking-tight"
              style={{ color: selected.color }}
            >
              {selected.year}
            </span>
            <h3 className="text-xl font-bold text-navy">{selected.theme}</h3>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
            {selected.tagline}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selected.milestones.map((m) => {
              const pillar = pillarById[m.pillar];
              const Icon = PILLAR_ICON[m.pillar];
              return (
                <article
                  key={m.title}
                  className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold text-white"
                      style={{ backgroundColor: pillar.color }}
                    >
                      <Icon className="h-3 w-3" aria-hidden />
                      {pillar.label}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${STATE_CLS[m.state]}`}
                    >
                      {stateLabel[m.state]}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold leading-snug text-navy">
                    {m.title}
                  </h4>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-navy-muted">
                    {m.desc}
                  </p>
                  <p className="mt-3 flex items-start gap-1.5 border-t border-gray-100 pt-3 text-[11px] font-semibold text-navy">
                    <Target
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: pillar.color }}
                      aria-hidden
                    />
                    {t.roadmapUi.outputLabel} {m.output}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {pillarCounts.map(({ pillar, count }) => (
              <span
                key={pillar.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: pillar.color }}
                  aria-hidden
                />
                {pillar.label}
                <span className="font-mono text-navy-muted">· {count}</span>
              </span>
            ))}
          </div>
        </div>

        <h3 className="mt-14 flex items-center gap-2 text-lg font-bold text-navy">
          <Map className="h-5 w-5 text-brand" aria-hidden />
          {t.roadmapUi.matrixTitle}
        </h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {years.map((yr) => (
            <article
              key={yr.year}
              className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div
                className="px-4 py-3 text-white"
                style={{ backgroundColor: yr.color }}
              >
                <p className="font-mono text-lg font-extrabold leading-none">
                  {yr.year}
                </p>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-white/85">
                  {yr.theme}
                </p>
              </div>
              <ul className="flex-1 space-y-3 px-4 py-4">
                {yr.milestones.map((m) => (
                  <li key={m.title} className="flex gap-2">
                    <span
                      className="mt-1 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: STATE_DOT[m.state] }}
                      title={stateLabel[m.state]}
                      aria-hidden
                    />
                    <span className="text-[11px] leading-snug text-navy">
                      <span className="font-semibold">{m.title}</span>
                      <span className="block text-navy-muted">
                        {pillarById[m.pillar].label} · {stateLabel[m.state]}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="mt-14 flex items-center gap-2 text-lg font-bold text-navy">
          <Layers className="h-5 w-5 text-brand" aria-hidden />
          {t.roadmapUi.alignmentTitle}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          {t.roadmapUi.alignmentIntro}
        </p>
        <div className="mt-5 space-y-3">
          {alignment.map((layer, i) => {
            const Icon = LAYER_ICONS[i] ?? Compass;
            const external = layer.sourceUrl.startsWith('http');
            return (
              <div
                key={layer.level}
                className="flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                style={{
                  marginLeft: `${i * 14}px`,
                  borderLeft: `5px solid ${layer.color}`,
                }}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                  style={{ backgroundColor: layer.color }}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-navy-muted">
                    {layer.level}
                  </p>
                  <p className="text-sm font-bold text-navy">{layer.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                    {layer.desc}
                  </p>
                </div>
                <a
                  href={layer.sourceUrl}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-surface-strong px-3 py-1.5 text-[11px] font-bold text-brand transition hover:bg-brand/10 sm:self-center"
                >
                  {layer.sourceLabel}
                  {external && <ExternalLink className="h-3 w-3" aria-hidden />}
                  <span className="sr-only">{t.roadmapUi.verifiedSuffix}</span>
                </a>
              </div>
            );
          })}
        </div>

        <h3 className="mt-12 flex items-center gap-2 text-lg font-bold text-navy">
          <Target className="h-5 w-5 text-brand" aria-hidden />
          {t.roadmapUi.sdgTitle}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          {t.roadmapUi.sdgIntro}{' '}
          <strong className="text-navy">{t.roadmapUi.sdgIntroStrong}</strong>
          {t.roadmapUi.sdgIntroAfter}
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sdgs.map((g) => (
            <article
              key={g.goal}
              className="flex gap-3.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl font-extrabold text-white"
                style={{ backgroundColor: g.color }}
                aria-hidden
              >
                {g.goal}
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-bold leading-snug text-navy">
                  SDG {g.goal} — {g.name}
                </h4>
                <ul className="mt-2 space-y-1">
                  {g.targets.map((tg) => (
                    <li key={tg.code} className="text-[11px] leading-snug text-navy-muted">
                      <span className="font-mono font-bold text-navy">{tg.code}</span>{' '}
                      {tg.label}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 border-t border-gray-100 pt-2 text-[11px] leading-relaxed text-navy">
                  {g.contribution}
                </p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-12 flex items-center gap-2 text-lg font-bold text-navy">
          <Gauge className="h-5 w-5 text-brand" aria-hidden />
          {t.roadmapUi.kpiTitle}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          {t.roadmapUi.kpiIntro}
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-surface-strong text-[11px] uppercase tracking-wider text-navy-muted">
                <th className="px-4 py-3 font-bold">{t.roadmapUi.kpiHeadPillar}</th>
                <th className="px-4 py-3 font-bold">{t.roadmapUi.kpiHeadIndicator}</th>
                <th className="px-4 py-3 font-bold">{t.roadmapUi.kpiHeadMeasure}</th>
                <th className="px-4 py-3 font-bold">{t.roadmapUi.kpiHeadEvidence}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {kpis.map((k) => {
                const pillar = pillarById[k.pillar];
                return (
                  <tr key={k.indicator} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: pillar.color }}
                          aria-hidden
                        />
                        {pillar.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold text-navy">{k.indicator}</td>
                    <td className="px-4 py-3 leading-relaxed text-navy-muted">
                      {k.measure}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-navy-muted">
                      {k.evidence}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guardrails.map((g, i) => {
            const Icon = GUARDRAIL_ICONS[i] ?? ShieldCheck;
            return (
              <div
                key={g.title}
                className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-surface p-5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy">{g.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-navy-muted">
                    {g.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-navy/80 bg-navy p-6 text-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold">{t.roadmapUi.sourcesTitle}</h3>
            <span className="font-mono text-[10px] tracking-wider text-white/50">
              {t.roadmapUi.sourcesMeta}
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/65">
            {t.roadmapUi.sourcesIntro}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TREND_SOURCES.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-white/20"
                title={`${s.publisher} — diverifikasi`}
              >
                {s.label}
                <span className="text-white/50">· {s.publisher}</span>
                <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            ))}
          </div>
          <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-white/50">
            {t.roadmapUi.sourcesNote}
          </p>
        </div>
      </div>
    </section>
  );
}
