/**
 * Mesin analisis draft proposal.
 *
 * Berjalan sepenuhnya di browser (tanpa API key, tanpa server) agar mahasiswa
 * mendapat umpan balik instan. Hasilnya dipakai sebagai dasar dashboard, lalu
 * (opsional) diteruskan ke LLM melalui Supabase Edge Function untuk parafrase
 * judul yang lebih halus — lihat src/lib/llm.ts.
 *
 * Tidak ada klaim "AI ajaib": skor di sini transparan dan bisa ditelusuri
 * kembali ke kata kunci yang terdeteksi.
 */

import {
  AREAS,
  AREA_BY_ID,
  GAP_SIGNALS,
  OBJECTIVE_VERBS,
  type AreaId,
  type ExpertiseArea,
} from '@/data/expertise';
import {
  DATA_SOURCES,
  SOURCE_BY_ID,
  type DataSource,
} from '@/data/dataSources';

export type Jenis = 'ta' | 'pkm';

export interface ProposalDraft {
  jenis: Jenis;
  judul: string;
  masalah: string;
  tujuan: string;
  metode: string;
  /** id sumber data yang dipilih mahasiswa */
  sumberData: string[];
}

export interface AreaMatch {
  id: AreaId;
  title: string;
  short: string;
  color: string;
  score: number;
  matched: string[];
}

export interface Dimension {
  key: string;
  label: string;
  score: number;
  weight: number;
  note: string;
}

export interface TitleSuggestion {
  title: string;
  fit: number;
  why: string;
}

export interface ActionItem {
  priority: 'tinggi' | 'sedang' | 'rendah';
  text: string;
}

export interface RecommendedSource {
  source: DataSource;
  reason: string;
}

export interface Analysis {
  overall: number;
  grade: string;
  areas: AreaMatch[];
  dimensions: Dimension[];
  matchedTerms: string[];
  missingTerms: string[];
  titles: TitleSuggestion[];
  recommendedSources: RecommendedSource[];
  actions: ActionItem[];
  stats: {
    judulWords: number;
    masalahWords: number;
    tujuanWords: number;
    metodeWords: number;
    jumlahSumber: number;
  };
  consistency: {
    score: number;
    overlap: number;
    issues: string[];
  };
  generatedAt: string;
}

/* ── utilitas teks ───────────────────────────────────────────── */

const STOPWORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'untuk', 'pada', 'dengan', 'dalam',
  'ini', 'itu', 'adalah', 'akan', 'juga', 'atau', 'karena', 'sebagai',
  'oleh', 'telah', 'sudah', 'belum', 'bisa', 'dapat', 'agar', 'serta',
  'para', 'sebuah', 'suatu', 'lebih', 'sangat', 'saat', 'ketika', 'serta',
  'yaitu', 'yakni', 'sehingga', 'sementara', 'berikut', 'tersebut', 'the',
  'and', 'of', 'to', 'in', 'for', 'on', 'with', 'is', 'are', 'be', 'by',
  'an', 'as', 'at', 'or', 'from', 'that', 'this', 'will', 'can', 'into',
  'using', 'use', 'based', 'study', 'research', 'paper', 'proposed',
]);

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const escapeRegExp = (s: string): string =>
  s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const clamp = (v: number, lo = 0, hi = 100): number =>
  Math.max(lo, Math.min(hi, v));

const countWords = (s: string): number =>
  s.trim() ? s.trim().split(/\s+/).length : 0;

/** Hapus kata umum, kembalikan kata konten unik. */
function contentWords(s: string): Set<string> {
  const out = new Set<string>();
  for (const w of normalize(s).split(' ')) {
    if (w.length > 2 && !STOPWORDS.has(w)) out.add(w);
  }
  return out;
}

/* ── peta pencocok per area (memoized) ───────────────────────── */

interface Matcher {
  display: string;
  norm: string;
  weight: number;
  test: (text: string) => boolean;
}

function buildMatchers(area: ExpertiseArea): Matcher[] {
  const seen = new Set<string>();
  const out: Matcher[] = [];
  for (const k of area.keywords) {
    const norm = normalize(k.t);
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    const test =
      norm.includes(' ') || norm.length > 3
        ? (text: string) => text.includes(norm)
        : (text: string) => new RegExp(`\\b${escapeRegExp(norm)}\\b`).test(text);
    out.push({ display: k.t, norm, weight: k.w, test });
  }
  return out;
}

const MATCHER_CACHE = new Map<AreaId, Matcher[]>();
function matchersFor(area: ExpertiseArea): Matcher[] {
  let m = MATCHER_CACHE.get(area.id);
  if (!m) {
    m = buildMatchers(area);
    MATCHER_CACHE.set(area.id, m);
  }
  return m;
}

/** Bobot lapangan teks — judul paling menentukan arah proposal. */
const FIELD_WEIGHT = { judul: 3, tujuan: 2.5, metode: 2, masalah: 1.5 } as const;
type FieldKey = keyof typeof FIELD_WEIGHT;

/* ── leksikon metodologi ─────────────────────────────────────── */

const TECHNIQUES = [
  'klasifikasi', 'classification', 'regresi', 'regression', 'clustering',
  'klasterisasi', 'analisis sentimen', 'sentiment analysis', 'nlp',
  'random forest', 'svm', 'neural network', 'deep learning', 'transformer',
  'tf idf', 'cosine similarity', 'ahp', 'topsis', 'fuzzy', 'saw', 'swara',
  'multi criteria', 'studi kasus', 'case study', 'eksperimen', 'experiment',
  'benchmark', 'ragas', 'bleu', 'rouge', 'cross validation', 'ablation',
  'kuesioner', 'questionnaire', 'wawancara', 'observasi', 'likert',
  'systematic mapping', 'systematic literature review', 'slr', 'prisma',
  'studi literatur', 'tinjauan pustaka', 'recommender', 'rekomendasi',
  'knowledge graph', 'retrieval augmented generation', 'rag', 'lora',
  'kuantisasi', 'quantization', 'user testing', 'usability', 'heuristic',
  'technology acceptance', 'tam', 'design science', 'rancang bangun',
];

const VALIDATION_TERMS = [
  'validasi', 'validation', 'uji', 'evaluasi', 'evaluation', 'benchmark',
  'pembanding', 'baseline', 'cross validation', 'akurasi', 'accuracy',
  'precision', 'recall', 'f1', 'metrik', 'metric', 'likert', 'cronbach',
  'reliabilitas', 'reliability', 'validitas', 'validity', 'perbandingan',
  'ablation', 'user testing', 'hasil pengujian',
];

function countHits(haystack: string, list: string[]): string[] {
  return list.filter((t) => {
    const n = normalize(t);
    if (n.includes(' ') || n.length > 3) return haystack.includes(n);
    return new RegExp(`\\b${escapeRegExp(n)}\\b`).test(haystack);
  });
}

/* ── penyusun judul ──────────────────────────────────────────── */

interface Slot {
  key: string;
  label: string;
  match: string;
}

const TECH_SLOTS: Slot[] = [
  { key: 'rag', label: 'Retrieval-Augmented Generation', match: 'retrieval augmented generation' },
  { key: 'rag_short', label: 'RAG', match: 'rag' },
  { key: 'llm', label: 'Large Language Model', match: 'large language model' },
  { key: 'llm_short', label: 'LLM', match: 'llm' },
  { key: 'chatbot', label: 'Chatbot', match: 'chatbot' },
  { key: 'ml', label: 'Machine Learning', match: 'machine learning' },
  { key: 'dl', label: 'Deep Learning', match: 'deep learning' },
  { key: 'nlp', label: 'Natural Language Processing', match: 'natural language processing' },
  { key: 'cv', label: 'Computer Vision', match: 'computer vision' },
  { key: 'iot', label: 'IoT', match: 'internet of things' },
  { key: 'expert', label: 'Sistem Pakar', match: 'sistem pakar' },
  { key: 'fuzzy', label: 'Fuzzy', match: 'fuzzy' },
  { key: 'ahp', label: 'AHP', match: 'ahp' },
  { key: 'topsis', label: 'TOPSIS', match: 'topsis' },
];

const CONTEXT_SLOTS: Slot[] = [
  { key: 'campus', label: 'Layanan Informasi Kampus', match: 'layanan kampus' },
  { key: 'campus2', label: 'Layanan Informasi Kampus', match: 'asisten kampus' },
  { key: 'campus3', label: 'Layanan Informasi Kampus', match: 'kampus' },
  { key: 'wellness', label: 'Kesejahteraan Mahasiswa', match: 'kesehatan mental' },
  { key: 'wellness2', label: 'Kesejahteraan Mahasiswa', match: 'kesejahteraan' },
  { key: 'wellness3', label: 'Kesejahteraan Mahasiswa', match: 'wellbeing' },
  { key: 'umkm', label: 'UMKM', match: 'umkm' },
  { key: 'learning', label: 'Proses Pembelajaran', match: 'pembelajaran' },
  { key: 'learning2', label: 'Proses Pembelajaran', match: 'pendidikan' },
  { key: 'learning3', label: 'Proses Pembelajaran', match: 'e learning' },
];

const ASPECT_SLOTS: Slot[] = [
  { key: 'faith', label: 'Keterlacakan Jawaban', match: 'faithfulness' },
  { key: 'faith2', label: 'Keterlacakan Jawaban', match: 'sitasi' },
  { key: 'transp', label: 'Transparansi', match: 'transparansi' },
  { key: 'audit', label: 'Auditabilitas', match: 'auditabilitas' },
  { key: 'hallu', label: 'Ketepatan Jawaban', match: 'hallucination' },
  { key: 'acc', label: 'Akurasi', match: 'akurasi' },
  { key: 'acc2', label: 'Akurasi', match: 'accuracy' },
  { key: 'use', label: 'Penerimaan Pengguna', match: 'technology acceptance' },
  { key: 'use2', label: 'Penerimaan Pengguna', match: 'penerimaan' },
  { key: 'eff', label: 'Efektivitas', match: 'efektivitas' },
  { key: 'eff2', label: 'Efektivitas', match: 'efektif' },
  { key: 'quality', label: 'Kualitas Layanan', match: 'kualitas' },
  { key: 'literacy', label: 'Literasi AI', match: 'literasi ai' },
  { key: 'privacy', label: 'Perlindungan Privasi', match: 'privasi' },
];

const METHOD_SLOTS: Slot[] = [
  { key: 'exp', label: 'Studi Eksperimental', match: 'eksperimen' },
  { key: 'exp2', label: 'Studi Eksperimental', match: 'experiment' },
  { key: 'case', label: 'Studi Kasus', match: 'studi kasus' },
  { key: 'case2', label: 'Studi Kasus', match: 'case study' },
  { key: 'slr', label: 'Tinjauan Pustaka Sistematis', match: 'systematic literature review' },
  { key: 'slr2', label: 'Tinjauan Pustaka Sistematis', match: 'tinjauan pustaka' },
  { key: 'survey', label: 'Penelitian Survei', match: 'survei' },
  { key: 'survey2', label: 'Penelitian Survei', match: 'kuesioner' },
  { key: 'qual', label: 'Penelitian Kualitatif', match: 'kualitatif' },
  { key: 'quant', label: 'Penelitian Kuantitatif', match: 'kuantitatif' },
  { key: 'design', label: 'Rancang Bangun', match: 'rancang bangun' },
  { key: 'dev', label: 'Pengembangan', match: 'pengembangan' },
];

function pickSlot(haystack: string, slots: Slot[], fallback: string): Slot {
  for (const s of slots) {
    const n = normalize(s.match);
    const hit =
      n.includes(' ') || n.length > 3
        ? haystack.includes(n)
        : new RegExp(`\\b${escapeRegExp(n)}\\b`).test(haystack);
    if (hit) return s;
  }
  return { key: 'default', label: fallback, match: '' };
}

/* ── fungsi utama ────────────────────────────────────────────── */

export function analyze(draft: ProposalDraft): Analysis {
  const fields: Record<FieldKey, string> = {
    judul: normalize(draft.judul),
    masalah: normalize(draft.masalah),
    tujuan: normalize(draft.tujuan),
    metode: normalize(draft.metode),
  };
  const all = `${fields.judul} ${fields.masalah} ${fields.tujuan} ${fields.metode}`;

  /* 1. Kecocokan tiap arah riset */
  const areas: AreaMatch[] = AREAS.map((area) => {
    const ms = matchersFor(area);
    const matched: string[] = [];
    let raw = 0;

    for (const m of ms) {
      let best = 0;
      (Object.keys(fields) as FieldKey[]).forEach((f) => {
        if (m.test(fields[f])) best = Math.max(best, FIELD_WEIGHT[f]);
      });
      if (best > 0) {
        raw += m.weight * best;
        matched.push(m.display);
      }
    }
    // Skor jenuh eksponensial: 8 poin mentah ≈ 68, 16 ≈ 88, 24 ≈ 96.
    const score = clamp(Math.round(100 * (1 - Math.exp(-raw / 7))));
    return {
      id: area.id,
      title: area.title,
      short: area.short,
      color: area.color,
      score,
      matched,
    };
  }).sort((a, b) => b.score - a.score);

  const topArea = areas[0];
  const topAreaMeta = AREA_BY_ID[topArea.id];

  /* 2. Dimensi dashboard */
  const titleWords = contentWords(draft.judul);
  const goalWords = contentWords(draft.tujuan);
  let inter = 0;
  titleWords.forEach((w) => {
    if (goalWords.has(w)) inter += 1;
  });
  const overlap = titleWords.size ? inter / titleWords.size : 0;

  const goalVerbHit = countHits(fields.tujuan, OBJECTIVE_VERBS);
  const hasIndicator =
    /(\d+\s*%|\d+ persen|dibandingkan|sebelum dan sesudah|baseline|pembanding|indikator|metrik)/.test(
      fields.tujuan,
    );

  const consistencyScore = clamp(
    Math.round(
      100 *
        (0.45 * clamp(overlap * 1.6, 0, 1) +
          0.35 * (goalVerbHit.length > 0 ? 1 : 0) +
          0.2 * (hasIndicator ? 1 : 0)),
    ),
  );

  const consistencyIssues: string[] = [];
  if (overlap < 0.3) {
    consistencyIssues.push(
      `Hanya ${Math.round(overlap * 100)}% kata kunci judul muncul kembali di tujuan — judul dan tujuan tampak berjalan di jalur terpisah.`,
    );
  }
  if (goalVerbHit.length === 0) {
    consistencyIssues.push(
      'Tujuan belum memakai kata kerja terukur (menganalisis, mengevaluasi, membandingkan, menguji).',
    );
  }
  if (!hasIndicator) {
    consistencyIssues.push(
      'Tujuan belum menyebut indikator keberhasilan (metrik, pembanding, atau angka target).',
    );
  }

  /* 3. Kejelasan rumusan masalah */
  const problemWords = countWords(draft.masalah);
  const lenScore = clamp(problemWords / 45, 0, 1);
  const gapHit = countHits(fields.masalah, GAP_SIGNALS);
  const gapScore = clamp(gapHit.length / 3, 0, 1);
  const specificity =
    topArea.matched.length > 0 && /\d/.test(fields.masalah) ? 1 : topArea.matched.length > 0 ? 0.7 : 0.25;
  const clarityScore = clamp(
    Math.round(100 * (0.4 * lenScore + 0.35 * gapScore + 0.25 * specificity)),
  );

  /* 4. Kelayakan sumber data */
  const chosen = draft.sumberData
    .map((id) => SOURCE_BY_ID[id])
    .filter((s): s is DataSource => Boolean(s));
  const countScore = clamp(chosen.length / 3, 0, 1);
  let tagHits = 0;
  for (const s of chosen) {
    if (s.tags.some((t) => fields.judul.includes(normalize(t)) || all.includes(normalize(t)))) {
      tagHits += 1;
    }
  }
  const relevanceScore = chosen.length ? clamp(tagHits / chosen.length, 0, 1) : 0;
  const dataScore = clamp(
    Math.round(100 * (0.5 * countScore + 0.5 * relevanceScore)),
  );

  /* 5. Kekuatan metode */
  const methodWords = countWords(draft.metode);
  const methodLenScore = clamp(methodWords / 35, 0, 1);
  const techHit = countHits(fields.metode, TECHNIQUES);
  const techScore = clamp(techHit.length / 2, 0, 1);
  const valHit = countHits(fields.metode, VALIDATION_TERMS);
  const valScore = clamp(valHit.length / 2, 0, 1);
  const methodScore = clamp(
    Math.round(100 * (0.35 * methodLenScore + 0.4 * techScore + 0.25 * valScore)),
  );

  const dimensions: Dimension[] = [
    {
      key: 'fit',
      label: 'Kecocokan Kepakaran',
      score: topArea.score,
      weight: 0.4,
      note:
        topArea.score >= 60
          ? `Beririsan dengan arah riset "${topArea.title}".`
          : `Belum cukup menyentuh arah riset "${topArea.title}".`,
    },
    {
      key: 'consistency',
      label: 'Konsistensi Tujuan',
      score: consistencyScore,
      weight: 0.2,
      note:
        consistencyScore >= 65
          ? 'Judul, masalah, dan tujuan saling menopang.'
          : 'Judul, masalah, dan tujuan perlu diselaraskan kembali.',
    },
    {
      key: 'clarity',
      label: 'Kejelasan Masalah',
      score: clarityScore,
      weight: 0.15,
      note:
        clarityScore >= 65
          ? `Rumusan masalah tergolong tajam (${gapHit.length} sinyal celah terdeteksi).`
          : 'Rumusan masalah masih umum — sebutkan celah dan pihak yang terdampak.',
    },
    {
      key: 'data',
      label: 'Kelayakan Data',
      score: dataScore,
      weight: 0.1,
      note:
        chosen.length >= 2
          ? `${chosen.length} sumber data valid dipilih; ${tagHits} langsung relevan dengan draft.`
          : 'Pilih minimal 2 sumber data agar klaim dapat diverifikasi.',
    },
    {
      key: 'method',
      label: 'Kekuatan Metode',
      score: methodScore,
      weight: 0.15,
      note:
        methodScore >= 65
          ? `Metode spesifik terdeteksi (${techHit.slice(0, 3).join(', ') || 'teknik teridentifikasi'}).`
          : 'Metode masih belum spesifik — sebutkan teknik dan langkah validasinya.',
    },
  ];

  const overall = clamp(
    Math.round(dimensions.reduce((s, d) => s + d.score * d.weight, 0)),
  );

  const grade =
    overall >= 85
      ? 'Sangat Selaras'
      : overall >= 70
        ? 'Selaras'
        : overall >= 55
          ? 'Cukup — perlu perbaikan'
          : overall >= 40
            ? 'Kurang Selaras'
            : 'Perlu Arah Ulang';

  /* 6. Rekomendasi judul */
  const tech = pickSlot(all, TECH_SLOTS, 'Kecerdasan Buatan');
  const context = pickSlot(all, CONTEXT_SLOTS, 'Layanan Digital');
  const aspect = pickSlot(all, ASPECT_SLOTS, 'Kualitas Layanan');
  const method = pickSlot(fields.metode, METHOD_SLOTS, 'Studi Empiris');

  const isPkm = draft.jenis === 'pkm';
  const patterns = isPkm
    ? [
        `${tech.label} untuk ${context.label}: Inovasi ${aspect.label} bagi Penerima Manfaat`,
        `Penerapan ${tech.label} dalam ${context.label} guna Meningkatkan ${aspect.label}`,
        `${context.label} Berbasis ${tech.label}: ${method.label} atas ${aspect.label}`,
      ]
    : [
        `Rancang Bangun ${tech.label} untuk ${context.label} dengan Evaluasi ${aspect.label}`,
        `Evaluasi ${aspect.label} ${tech.label} pada ${context.label}: ${method.label}`,
        `${tech.label} untuk ${context.label} — ${method.label} terhadap ${aspect.label}`,
      ];

  const titles: TitleSuggestion[] = patterns.map((t, i) => ({
    title: t,
    fit: clamp(overall - i * 4),
    why: `Memakai ${tech.label} yang terdeteksi pada draft, menempatkan ${context.label} sebagai objek, dan menonjolkan ${aspect.label} — selaras dengan ${topArea.short}.`,
  }));

  /* 7. Rekomendasi sumber data */
  const recommended = recommendSources(draft, all, topArea);

  /* 8. Tindakan perbaikan */
  const actions: ActionItem[] = [];
  if (topArea.score < 60) {
    const miss = topArea.matched.length
      ? ''
      : ` Istilah inti yang belum muncul: ${topAreaMeta.keywords
          .slice(0, 3)
          .map((k) => k.t)
          .join(', ')}.`;
    actions.push({
      priority: 'tinggi',
      text: `Perkuat penyelarasan dengan arah riset ${topArea.short} — masukkan istilah kunci yang relevan ke judul dan tujuan.${miss}`,
    });
  }
  if (consistencyScore < 65) {
    actions.push({
      priority: 'tinggi',
      text: `Selaraskan judul dan tujuan (tumpang tindih kata kunci saat ini ${Math.round(overlap * 100)}%). Ulangi kata kunci judul di kalimat tujuan.`,
    });
  }
  if (clarityScore < 65) {
    actions.push({
      priority: 'sedang',
      text: 'Perketat rumusan masalah: sebutkan kondisi saat ini, celah yang ditemukan, dan siapa yang terdampak.',
    });
  }
  if (methodScore < 65) {
    actions.push({
      priority: 'sedang',
      text: 'Tentukan teknik spesifik beserta langkah validasinya (metrik, pembanding, atau uji coba terkendali).',
    });
  }
  if (chosen.length < 2) {
    actions.push({
      priority: 'sedang',
      text: 'Pilih minimal 2 sumber data valid agar setiap klaim dalam proposal dapat diverifikasi.',
    });
  }
  if (actions.length === 0) {
    actions.push({
      priority: 'rendah',
      text: 'Draft sudah selaras. Lanjutkan ke penyusunan tinjauan pustaka dengan rujukan dari sumber yang direkomendasikan.',
    });
  }
  actions.push({
    priority: 'rendah',
    text: 'Kirimkan draft untuk ditinjau — Agent AI menyiapkan ringkasan analisis untuk Achmad Udin Zailani.',
  });

  /* 9. Kata kunci yang hilang (untuk ditampilkan) */
  const allAreaTerms = topAreaMeta.keywords.map((k) => normalize(k.t));
  const missingTerms = allAreaTerms.filter((t) => !all.includes(t)).slice(0, 6);

  return {
    overall,
    grade,
    areas,
    dimensions,
    matchedTerms: topArea.matched.slice(0, 14),
    missingTerms,
    titles,
    recommendedSources: recommended,
    actions,
    stats: {
      judulWords: countWords(draft.judul),
      masalahWords: problemWords,
      tujuanWords: countWords(draft.tujuan),
      metodeWords: methodWords,
      jumlahSumber: chosen.length,
    },
    consistency: {
      score: consistencyScore,
      overlap: Math.round(overlap * 100),
      issues: consistencyIssues,
    },
    generatedAt: new Date().toISOString(),
  };
}

/* ── pemilihan sumber data ───────────────────────────────────── */

function recommendSources(
  draft: ProposalDraft,
  all: string,
  topArea: AreaMatch,
): RecommendedSource[] {
  const scored: { source: DataSource; score: number; hits: string[] }[] = [];

  for (const s of DATA_SOURCES) {
    const hits = s.tags.filter((t) => all.includes(normalize(t)));
    let score = hits.length * 2;

    // metodologi menyaratkan sumber literasi
    if (/slr|tinjauan pustaka|systematic|prisma|review/.test(all) && s.kind === 'literasi') {
      score += 3;
    }
    // model/klasifikasi butuh dataset mentah
    if (/klasifikasi|prediksi|dataset|model|deep learning|machine learning/.test(all) && s.kind === 'dataset') {
      score += 3;
    }
    // selalu ada tempat untuk data resmi Indonesia
    if (s.kind === 'data' && s.id !== 'worldbank') score += 2;
    // standar etika relevan bila draft menyentuh etika/tata kelola
    if (/etika|transparansi|audit|tata kelola|governance|privasi/.test(all) && s.kind === 'standar') {
      score += 3;
    }
    // arah riset mendukung
    if (topArea.id === 'wellness' && s.id === 'pubmed') score += 4;
    if (topArea.id === 'hcai' && (s.id === 'ieee' || s.id === 'acm')) score += 3;
    if (topArea.id === 'edtech' && (s.id === 'kaggle' || s.id === 'uci')) score += 3;

    if (score > 0) scored.push({ source: s, score, hits });
  }

  scored.sort((a, b) => b.score - a.score);

  const reasons: Record<string, string> = {};
  for (const { source, hits } of scored) {
    reasons[source.id] = hits.length
      ? `Cocok dengan istilah draft: ${hits.slice(0, 3).join(', ')}.`
      : source.best;
  }

  // pastikan minimal satu sumber data resmi ikut terpilih
  const picked = scored.slice(0, 6).map((x) => x.source);
  if (!picked.some((s) => s.kind === 'data')) {
    const idn = DATA_SOURCES.find((s) => s.kind === 'data');
    if (idn) picked.push(idn);
  }

  return picked.slice(0, 6).map((source) => ({
    source,
    reason: reasons[source.id] ?? source.best,
  }));
}

/** Validasi ringkas sebelum analisis dijalankan. */
export function validateDraft(draft: ProposalDraft): string[] {
  const errs: string[] = [];
  if (draft.judul.trim().length < 10) errs.push('Judul minimal 10 karakter.');
  if (countWords(draft.masalah) < 12)
    errs.push('Rumusan masalah terlalu singkat — tuliskan minimal 12 kata.');
  if (countWords(draft.tujuan) < 8)
    errs.push('Tujuan penelitian terlalu singkat — tuliskan minimal 8 kata.');
  if (countWords(draft.metode) < 8)
    errs.push('Metode terlalu singkat — tuliskan minimal 8 kata.');
  return errs;
}
