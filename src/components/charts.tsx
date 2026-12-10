/**
 * Visualisasi dashboard — SVG murni, tanpa pustaka grafik tambahan.
 * Alasan: situs statis harus ringan, dan bentuk visual perlu menyatu dengan
 * token warna brand (#B6252A) / ember (#9C4A2E) yang sudah dipakai situs ini.
 */

import { useLang } from '@/i18n/LanguageContext';

/** Gauge busur untuk skor utama (0–100). */
export function Gauge({
  value,
  label,
  sub,
}: {
  value: number;
  label: string;
  sub?: string;
}) {
  const { t } = useLang();
  const cx = 100;
  const cy = 94;
  const r = 74;
  const clamped = Math.max(0, Math.min(100, value));
  const angle = (180 - (clamped / 100) * 180) * (Math.PI / 180);
  const x = cx + r * Math.cos(angle);
  const y = cy - r * Math.sin(angle);
  const color =
    clamped >= 75 ? '#15803D' : clamped >= 55 ? '#9C4A2E' : '#B6252A';

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 120" className="w-full max-w-[240px]" role="img" aria-label={`${label}: ${clamped} ${t.pm.from100}`}>
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#FBEDEA"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {clamped > 0.5 && (
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
          />
        )}
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          className="fill-navy"
          style={{ fontSize: 42, fontWeight: 800, letterSpacing: '-0.03em' }}
        >
          {clamped}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          className="fill-navy-muted"
          style={{ fontSize: 12, fontWeight: 600 }}
        >
          {t.pm.from100}
        </text>
      </svg>
      <p className="mt-1 text-sm font-bold text-navy">{label}</p>
      {sub && <p className="mt-0.5 text-center text-xs text-navy-muted">{sub}</p>}
    </div>
  );
}

/** Radar 5 dimensi. */
export function Radar({
  axes,
  size = 260,
}: {
  axes: { label: string; value: number; color?: string }[];
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.32;
  const n = axes.length;
  const pt = (i: number, v: number) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return [cx + r * v * Math.cos(a), cy + r * v * Math.sin(a)] as const;
  };
  const poly = (v: number) =>
    axes.map((_, i) => pt(i, v).map((c) => c.toFixed(1)).join(',')).join(' ');
  const dataPoly = axes
    .map((a, i) => pt(i, Math.max(0.06, a.value / 100)).map((c) => c.toFixed(1)).join(','))
    .join(' ');

  return (
    // viewBox ketat mengelilingi bbox isi (±9 unit padding) agar tidak ada
    // ruang mati; max-w menjaga skala font label tetap terbaca.
    <svg
      viewBox="-34 -6 320 236"
      className="mx-auto w-full max-w-[340px]"
      role="img"
      aria-label="Radar dimensi proposal"
    >
      {[0.25, 0.5, 0.75, 1].map((g) => (
        <polygon
          key={g}
          points={poly(g)}
          fill="none"
          stroke="#FBEDEA"
          strokeWidth={g === 1 ? 1.5 : 1}
        />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#FBEDEA" strokeWidth="1" />;
      })}
      <polygon points={dataPoly} fill="rgba(182,37,42,0.18)" stroke="#B6252A" strokeWidth="2.5" strokeLinejoin="round" />
      {axes.map((a, i) => {
        const [x, y] = pt(i, Math.max(0.06, a.value / 100));
        return <circle key={i} cx={x} cy={y} r="4" fill="#B6252A" stroke="#fff" strokeWidth="1.5" />;
      })}
      {axes.map((a, i) => {
        const [x, y] = pt(i, 1.3);
        const anchor = x > cx + 6 ? 'start' : x < cx - 6 ? 'end' : 'middle';
        return (
          <g key={`l-${i}`}>
            <text
              x={x}
              y={y}
              textAnchor={anchor}
              className="fill-navy"
              style={{ fontSize: 11, fontWeight: 700 }}
            >
              {a.label}
            </text>
            <text
              x={x}
              y={y + 13}
              textAnchor={anchor}
              className="fill-navy-muted"
              style={{ fontSize: 11, fontWeight: 700 }}
            >
              {a.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Bar horizontal untuk perbandingan antar-arah riset. */
export function BarRow({
  label,
  value,
  color = '#B6252A',
  hint,
}: {
  label: string;
  value: number;
  color?: string;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-bold text-navy">{label}</span>
        <span className="font-mono text-xs font-bold text-navy-muted">{value}</span>
      </div>
      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-strong">
        <div
          className="h-full rounded-full transition-[width] duration-700"
          style={{ width: `${Math.max(2, Math.min(100, value))}%`, backgroundColor: color }}
          role="img"
          aria-label={`${label}: ${value}`}
        />
      </div>
      {hint && <p className="mt-1 text-[11px] leading-snug text-navy-muted">{hint}</p>}
    </div>
  );
}

/** Cincin progres untuk indikator ringkas. */
export function Donut({
  value,
  label,
  color = '#B6252A',
}: {
  value: number;
  label: string;
  color?: string;
}) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" role="img" aria-label={`${label}: ${v}`}>
        <circle cx="32" cy="32" r={r} fill="none" stroke="#FBEDEA" strokeWidth="8" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${(v / 100) * c} ${c}`}
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="37" textAnchor="middle" className="fill-navy" style={{ fontSize: 16, fontWeight: 800 }}>
          {v}
        </text>
      </svg>
      <div>
        <p className="text-xs font-bold text-navy">{label}</p>
      </div>
    </div>
  );
}
