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
  PILLAR_BY_ID,
  STATE_LABEL,
  type MilestoneState,
  type RoadmapPillarId,
} from '@/data/roadmap';

const PILLAR_ICON: Record<RoadmapPillarId, typeof FlaskConical> = {
  riset: FlaskConical,
  produk: Store,
  didik: GraduationCap,
  kolab: Handshake,
  platform: Bot,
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
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (year: number) => void;
}) {
  const W = 920;
  const H = 208;
  const y = 116;
  const xs = ROADMAP.map((_, i) => 84 + i * 188);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Linimasa roadmap 2026 sampai 2030. Pilih tahun pada tombol di bawah untuk rincian."
    >
      {/* penanda posisi sekarang */}
      <polygon points="84,58 74,74 94,74" fill="#C8102E" />
      <text
        x={84}
        y={48}
        textAnchor="middle"
        style={{ fontSize: 12, fontWeight: 800, fill: '#C8102E' }}
      >
        Des 2026 · sekarang
      </text>

      {/* ruas antar-tahun */}
      {ROADMAP.slice(0, -1).map((yr, i) => (
        <rect
          key={yr.year}
          x={xs[i] + 30}
          y={y - 6}
          width={xs[i + 1] - xs[i] - 60}
          height={12}
          rx={6}
          fill={yr.color}
          opacity={selected === yr.year || selected === ROADMAP[i + 1].year ? 0.95 : 0.45}
        />
      ))}

      {ROADMAP.map((yr, i) => {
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
                r={36}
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
              r={28}
              fill={active ? yr.color : '#FFFFFF'}
              stroke={yr.color}
              strokeWidth={5}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              style={{
                fontSize: 15,
                fontWeight: 800,
                fill: active ? '#FFFFFF' : '#2D2020',
              }}
            >
              {yr.year}
            </text>
            <text
              x={x}
              y={y + 52}
              textAnchor="middle"
              style={{ fontSize: 13, fontWeight: 700, fill: yr.color }}
            >
              {yr.short}
            </text>
            <text
              x={x}
              y={y + 70}
              textAnchor="middle"
              style={{ fontSize: 11, fontWeight: 600, fill: '#735C59' }}
            >
              {yr.year === 2026 ? 'Fondasi berjalan' : 'Target'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Roadmap() {
  const [selectedYear, setSelectedYear] = useState(2026);
  const selected =
    ROADMAP.find((r) => r.year === selectedYear) ?? ROADMAP[0];

  const pillarCounts = ROADMAP_PILLARS.map((p) => ({
    pillar: p,
    count: ROADMAP.reduce(
      (s, y) => s + y.milestones.filter((m) => m.pillar === p.id).length,
      0,
    ),
  }));

  return (
    <section id="roadmap" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          PETA JALAN RISET 2026–2030
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Roadmap lima tahun: dari bukti awal menuju dampak yang terukur
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">
          Disusun oleh tim Agent AI (A-01…A-05) dari isi situs ini dan sumber
          tren terverifikasi, atas permintaan Achmad Udin Zailani. Setiap
          milestone berstatus jujur: <strong className="text-navy">sudah
          berjalan</strong> hanya untuk yang tertulis di situs; sisanya{' '}
          <strong className="text-navy">target</strong> yang dapat disesuaikan.
        </p>

        {/* ── Visualisasi linimasa ─────────────────────────────── */}
        <div className="mt-10 rounded-2xl border border-gray-200 bg-surface p-4 shadow-sm sm:p-6">
          <TimelineSvg selected={selectedYear} onSelect={setSelectedYear} />

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {ROADMAP.map((yr) => {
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
              Sudah berjalan — tertulis di situs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-600" aria-hidden />
              Sedang berjalan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gray-400" aria-hidden />
              Target — rencana yang dapat disesuaikan
            </span>
          </div>
        </div>

        {/* ── Rincian tahun terpilih ───────────────────────────── */}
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
              const pillar = PILLAR_BY_ID[m.pillar];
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
                      {STATE_LABEL[m.state]}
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
                    Luaran: {m.output}
                  </p>
                </article>
              );
            })}
          </div>

          {/* legenda pilar + jumlah milestone */}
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

        {/* ── Matriks lengkap 2026–2030 ────────────────────────── */}
        <h3 className="mt-14 flex items-center gap-2 text-lg font-bold text-navy">
          <Map className="h-5 w-5 text-brand" aria-hidden />
          Matriks lengkap — lima tahun dalam satu pandangan
        </h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {ROADMAP.map((yr) => (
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
                      title={STATE_LABEL[m.state]}
                      aria-hidden
                    />
                    <span className="text-[11px] leading-snug text-navy">
                      <span className="font-semibold">{m.title}</span>
                      <span className="block text-navy-muted">
                        {PILLAR_BY_ID[m.pillar].label} · {STATE_LABEL[m.state]}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* ── Penyelarasan berlapis ────────────────────────────── */}
        <h3 className="mt-14 flex items-center gap-2 text-lg font-bold text-navy">
          <Layers className="h-5 w-5 text-brand" aria-hidden />
          Penyelarasan berlapis — dari dunia hingga pribadi
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          Roadmap pribadi ini diturunkan berjenjang: tren dunia dan standar
          global → prioritas nasional Indonesia → Renstra Telkom University →
          Direktorat Kampus Jakarta → KK Insight → karya Achmad Udin Zailani.
          Setiap lapis menaut ke sumber resminya.
        </p>
        <div className="mt-5 space-y-3">
          {ALIGNMENT_LAYERS.map((layer, i) => {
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
                  <span className="sr-only">· diverifikasi 10 Des 2026</span>
                </a>
              </div>
            );
          })}
        </div>

        {/* ── Pemetaan SDG ─────────────────────────────────────── */}
        <h3 className="mt-12 flex items-center gap-2 text-lg font-bold text-navy">
          <Target className="h-5 w-5 text-brand" aria-hidden />
          Terhubung ke SDG — target resmi PBB yang terukur
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          Enam goal yang benar-benar disentuh karya di situs ini, dirinci ke
          target resminya (sumber: sdgs.un.org). Warna kotak = warna resmi SDG.
          Indikator global SDG adalah level negara — klaim di sini selalu{' '}
          <strong className="text-navy">proksi lokal yang terukur</strong>,
          bukan perubahan angka nasional.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SDG_GOALS.map((g) => (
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
                  {g.targets.map((t) => (
                    <li key={t.code} className="text-[11px] leading-snug text-navy-muted">
                      <span className="font-mono font-bold text-navy">{t.code}</span>{' '}
                      {t.label}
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

        {/* ── KPI terukur ──────────────────────────────────────── */}
        <h3 className="mt-12 flex items-center gap-2 text-lg font-bold text-navy">
          <Gauge className="h-5 w-5 text-brand" aria-hidden />
          Goal yang terukur — indikator, cara ukur, dan bukti
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-muted">
          Definisi indikator dan sumber buktinya dikunci agar pencapaiannya
          dapat diaudit — bukan sekadar klaim. Angka awal memakai target
          roadmap pribadi Achmad Udin Zailani (antara lain akurasi ≥85% dan
          1.000 pengguna pada 2026), yang ditinjau ulang pada 2027.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-surface-strong text-[11px] uppercase tracking-wider text-navy-muted">
                <th className="px-4 py-3 font-bold">Pilar</th>
                <th className="px-4 py-3 font-bold">Indikator terukur</th>
                <th className="px-4 py-3 font-bold">Cara ukur</th>
                <th className="px-4 py-3 font-bold">Sumber bukti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ROADMAP_KPIS.map((k) => {
                const pillar = PILLAR_BY_ID[k.pillar];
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

        {/* ── Pagar pengaman ───────────────────────────────────── */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_GUARDRAILS.map((g, i) => {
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

        {/* ── Sumber tren terverifikasi ────────────────────────── */}
        <div className="mt-10 rounded-2xl border border-navy/80 bg-navy p-6 text-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold">
              Penyelaras eksternal — sumber tren terverifikasi
            </h3>
            <span className="font-mono text-[10px] tracking-wider text-white/50">
              diakses 10 Des 2026 · A-05
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/65">
            Roadmap ini tidak mengarang tren: ia diselaraskan ke laporan WEF,
            panduan UNESCO, kerangka risiko NIST, rekomendasi WHO, survei
            evaluasi RAG, dan studi adopsi AI UMKM OECD. OECD memblokir bot
            (403) tetapi hidup di browser.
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
            research-agent · memetakan 3 arah riset + 6 sumber tren · review-agent ·
            6 URL resolve · human · roadmap berlaku setelah disetujui Achmad Udin
            Zailani
          </p>
        </div>
      </div>
    </section>
  );
}
