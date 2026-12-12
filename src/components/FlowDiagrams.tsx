import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Diagram alir animasi (metode dashmotion): konektor putus-putus mengalir
 * searah eksekusi (stroke-dashoffset) + titik cahaya berjalan (animateMotion).
 * Geometri node/edge dihasilkan layout.py dashmotion (checker: 0 pelanggaran),
 * digambar ulang dengan token Telkom. Animasi berhenti pada reduced-motion.
 */

type Geom = { x: number; y: number; w: number; h: number; pill?: boolean };

function useFlowMotion() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  return { paused, setPaused, showDots: !reduced && !paused, svgRef };
}

function FlowShell({
  title,
  descId,
  width,
  height,
  pauseLabel,
  playLabel,
  children,
}: {
  title: string;
  descId?: string;
  width: number;
  height: number;
  pauseLabel: string;
  playLabel: string;
  children: (showDots: boolean, markerId: string) => ReactNode;
}) {
  const { paused, setPaused, showDots, svgRef } = useFlowMotion();
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const markerId = `dm-arrow-${rawId}`;
  return (
    <div className={paused ? 'dm-paused' : undefined}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        aria-describedby={descId}
        className="h-auto w-full"
      >
        <title>{title}</title>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path
              d="M2 1L8 5L2 9"
              fill="none"
              stroke="context-stroke"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        {children(showDots, markerId)}
      </svg>
      <div className="mt-1 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-cream/75 transition hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          {paused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
          {paused ? playLabel : pauseLabel}
        </button>
      </div>
    </div>
  );
}

function Edges({ paths, markerId }: { paths: string[]; markerId: string }) {
  return (
    <g fill="none">
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="#D8B45A"
          strokeWidth="1.6"
          opacity="0.9"
          className="dm-flow"
          markerEnd={`url(#${markerId})`}
        />
      ))}
    </g>
  );
}

function Dot({ d, begin, dur }: { d: string; begin: string; dur: string }) {
  return (
    <circle r="3.5" fill="#F3EAD3" stroke="#8A6D1F" strokeWidth="0.6">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
    </circle>
  );
}

function wrapWords(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length <= maxChars || !cur) cur = next;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function FlowNode({
  g,
  lines,
  accent = '#C9A227',
  lineColors,
}: {
  g: Geom;
  lines: string[];
  accent?: string;
  lineColors?: string[];
}) {
  const cx = g.x + g.w / 2;
  const cy = g.y + g.h / 2;
  const fontSize = g.w < 140 ? 12.5 : 13.5;
  return (
    <g>
      <rect
        x={g.x}
        y={g.y}
        width={g.w}
        height={g.h}
        rx={g.pill ? g.h / 2 : 10}
        fill={g.pill ? '#C9A227' : '#FFF9F4'}
        stroke={g.pill ? '#8A6D1F' : accent}
        strokeWidth={g.pill ? 1.5 : 1.4}
        style={{ filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.28))' }}
      />
      {lines.map((ln, i) => (
        <text
          key={i}
          x={cx}
          y={cy + (i - (lines.length - 1) / 2) * 16}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight={g.pill ? 800 : 600}
          fill={lineColors?.[i] ?? '#2E0D15'}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {ln}
        </text>
      ))}
    </g>
  );
}

const RISET_NODES: Record<string, Geom> = {
  HC: { x: 247.5, y: 34, w: 150, h: 40, pill: true },
  A: { x: 34, y: 137, w: 204, h: 44 },
  B: { x: 268, y: 130, w: 151, h: 58 },
  C: { x: 449, y: 137, w: 162, h: 44 },
  SAFE: { x: 267.5, y: 244, w: 110, h: 40, pill: true },
};
const RISET_EDGES = [
  'M322.5 74 V105.5 H136 V133',
  'M322.5 74 V102 H343.5 V126',
  'M322.5 74 V105.5 H530 V133',
  'M136 181 V212.5 H322.5 V240',
  'M343.5 188 V216 H322.5 V240',
  'M530 181 V212.5 H322.5 V240',
];
const RISET_ACCENTS: Record<string, string> = { A: '#B6252A', B: '#0F766E', C: '#9C4A2E' };

export function ResearchFlow({ titles, title, descId, pauseLabel, playLabel }: {
  titles: string[];
  title: string;
  descId?: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const linesFor = (id: string) => {
    const idx = ['A', 'B', 'C'].indexOf(id);
    return wrapWords(titles[idx], id === 'B' ? 16 : 24);
  };
  return (
    <FlowShell title={title} descId={descId} width={645} height={328} pauseLabel={pauseLabel} playLabel={playLabel}>
      {(showDots, markerId) => (
        <>
          <Edges paths={RISET_EDGES} markerId={markerId} />
          {showDots && (
            <g>
              <Dot d={RISET_EDGES[0]} begin="0s" dur="2.2s" />
              <Dot d={RISET_EDGES[1]} begin="0.7s" dur="2.2s" />
              <Dot d={RISET_EDGES[2]} begin="1.4s" dur="2.2s" />
            </g>
          )}
          <FlowNode g={RISET_NODES.HC} lines={['Human-Centered AI']} />
          {(['A', 'B', 'C'] as const).map((id) => (
            <FlowNode key={id} g={RISET_NODES[id]} lines={linesFor(id)} accent={RISET_ACCENTS[id]} />
          ))}
          <FlowNode g={RISET_NODES.SAFE} lines={['SAFE AI']} />
        </>
      )}
    </FlowShell>
  );
}

const ROADMAP_GEOM: Geom[] = [
  { x: 55.5, y: 34, w: 122, h: 44 },
  { x: 54.5, y: 134, w: 124, h: 44 },
  { x: 61.5, y: 234, w: 110, h: 44 },
  { x: 34, y: 334, w: 165, h: 44 },
  { x: 42.5, y: 434, w: 148, h: 44 },
];
const ROADMAP_EDGES = ['M116.5 78 V130', 'M116.5 178 V230', 'M116.5 278 V330', 'M116.5 378 V430'];

export function RoadmapFlow({ items, title, pauseLabel, playLabel }: {
  items: { year: number; short: string; color: string }[];
  title: string;
  pauseLabel: string;
  playLabel: string;
}) {
  return (
    <FlowShell title={title} width={233} height={522} pauseLabel={pauseLabel} playLabel={playLabel}>
      {(showDots, markerId) => (
        <>
          <Edges paths={ROADMAP_EDGES} markerId={markerId} />
          {showDots &&
            ROADMAP_EDGES.map((d, i) => (
              <Dot key={i} d={d} begin={`${i * 1.1}s`} dur="1.1s" />
            ))}
          {items.map((it, i) => (
            <FlowNode
              key={it.year}
              g={ROADMAP_GEOM[i]}
              lines={[String(it.year), it.short]}
              accent={it.color}
              lineColors={[it.color, '#2E0D15']}
            />
          ))}
        </>
      )}
    </FlowShell>
  );
}

const DAMPAK_NODES: Record<string, Geom> = {
  R: { x: 285, y: 34, w: 110, h: 40, pill: true },
  P: { x: 285, y: 130, w: 110, h: 44 },
  T: { x: 34, y: 230, w: 123, h: 44 },
  L: { x: 187, y: 230, w: 136, h: 44 },
  S: { x: 353, y: 230, w: 133, h: 44 },
  U: { x: 516, y: 230, w: 130, h: 44 },
  V: { x: 266, y: 330, w: 148, h: 44 },
  H: { x: 285, y: 430, w: 110, h: 40, pill: true },
};
const DAMPAK_EDGES = [
  'M340 74 V126',
  'M340 174 V202 H95.5 V226',
  'M340 174 V202 H255 V226',
  'M340 174 V202 H419.5 V226',
  'M340 174 V202 H581 V226',
  'M95.5 274 V302 H340 V326',
  'M255 274 V302 H340 V326',
  'M419.5 274 V302 H340 V326',
  'M581 274 V302 H340 V326',
  'M340 374 V426',
];
const DAMPAK_ACCENTS: Record<string, string> = { T: '#B6252A', L: '#0F766E', S: '#9C4A2E', U: '#33526B' };

export function ImpactFlow({ labels, title, descId, pauseLabel, playLabel }: {
  labels: { research: string; prototype: string; validation: string; downstream: string };
  title: string;
  descId?: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const nodeLabels: Record<string, string> = {
    R: labels.research,
    P: labels.prototype,
    T: 'TanyaKampus',
    L: 'LayananCerdas',
    S: 'SahabatTenang',
    U: 'UMKM Co-Pilot',
    V: labels.validation,
    H: labels.downstream,
  };
  return (
    <FlowShell title={title} descId={descId} width={680} height={514} pauseLabel={pauseLabel} playLabel={playLabel}>
      {(showDots, markerId) => (
        <>
          <Edges paths={DAMPAK_EDGES} markerId={markerId} />
          {showDots && (
            <g>
              <Dot d={DAMPAK_EDGES[0]} begin="0s" dur="1.2s" />
              <Dot d={DAMPAK_EDGES[1]} begin="1.2s" dur="1.2s" />
              <Dot d={DAMPAK_EDGES[5]} begin="2.4s" dur="1.2s" />
              <Dot d={DAMPAK_EDGES[9]} begin="3.6s" dur="1.2s" />
              <Dot d={DAMPAK_EDGES[3]} begin="1.8s" dur="1.2s" />
            </g>
          )}
          {Object.entries(DAMPAK_NODES).map(([id, g]) => (
            <FlowNode key={id} g={g} lines={[nodeLabels[id]]} accent={DAMPAK_ACCENTS[id] ?? '#C9A227'} />
          ))}
        </>
      )}
    </FlowShell>
  );
}

