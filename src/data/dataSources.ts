/**
 * Registri sumber data & literatur VALID untuk proposal mahasiswa.
 *
 * SETIAP url wajib diverifikasi sebelum dipakai. Status verifikasi 10 Des 2026:
 *   - 200  : terbuka penuh
 *   - 403  : hidup, hanya memblokir bot (normal di browser)
 *   - mati : TIDAK boleh masuk daftar ini
 *
 * Tidak ada domain yang dimasukkan tanpa uji resolve.
 */

export type SourceKind = 'literasi' | 'data' | 'dataset' | 'standar';
export type VerifyState = 'ok' | 'bot-block';

export interface DataSource {
  id: string;
  name: string;
  kind: SourceKind;
  /** siapa yang memelihara */
  keeper: string;
  url: string;
  /** untuk apa paling tepat dipakai */
  best: string;
  /** kata kunci yang memicu rekomendasi sumber ini */
  tags: string[];
  verified: string;
  state: VerifyState;
}

export const DATA_SOURCES: DataSource[] = [
  // ── Literasi / publikasi ilmiah ───────────────────────────────
  {
    id: 'scopus',
    name: 'Scopus',
    kind: 'literasi',
    keeper: 'Elsevier',
    url: 'https://www.scopus.com',
    best: 'Sitasi & quartile jurnal; sumber utama tinjauan pustaka terindeks.',
    tags: ['scopus', 'sitasi', 'jurnal', 'quartile', 'litelat', 'tinjauan', 'slr', 'review'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'wos',
    name: 'Web of Science',
    kind: 'literasi',
    keeper: 'Clarivate',
    url: 'https://www.webofscience.com',
    best: 'Verifikasi terbitan terindeks & dampak sitasi internasional.',
    tags: ['wos', 'web of science', 'clarivate', 'jurnal', 'sitasi', 'quartile'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'scholar',
    name: 'Google Scholar',
    kind: 'literasi',
    keeper: 'Google',
    url: 'https://scholar.google.com',
    best: 'Penelusuran awal lintas bidang; melihat sitasi per publikasi.',
    tags: ['scholar', 'sitasi', 'penelusuran', 'literatur', 'tinjauan', 'paper'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'sinta',
    name: 'SINTA',
    kind: 'literasi',
    keeper: 'Kemdiktisaintek',
    url: 'https://sinta.kemdiktisaintek.go.id',
    best: 'Peringkat jurnal & peneliti nasional; cek S1–S6 sebelum memilih venue.',
    tags: ['sinta', 'jurnal', 'peringkat', 'nasional', 'sk', 'akreditasi jurnal'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'doaj',
    name: 'DOAJ',
    kind: 'literasi',
    keeper: 'DOAJ',
    url: 'https://doaj.org',
    best: 'Daftar jurnal akses terbuka bereputasi — hindari jurnal predatori.',
    tags: ['doaj', 'open access', 'jurnal', 'predatori', 'akses terbuka'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'garuda_check',
    name: 'Neliti',
    kind: 'literasi',
    keeper: 'Neliti',
    url: 'https://neliti.com',
    best: 'Indeks & ringkasan publikasi Indonesia; alternatif penelusuran nasional.',
    tags: ['neliti', 'indonesia', 'jurnal', 'nasional', 'literatur'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'ieee',
    name: 'IEEE Xplore',
    kind: 'literasi',
    keeper: 'IEEE',
    url: 'https://ieeexplore.ieee.org',
    best: 'Riset teknik & komputasi; prosiding konferensi rekayasa.',
    tags: ['ieee', 'konferensi', 'rekayasa', 'teknik', 'komputer', 'iot'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'acm',
    name: 'ACM Digital Library',
    kind: 'literasi',
    keeper: 'ACM',
    url: 'https://dl.acm.org',
    best: 'Ilmu komputasi; HCI, sistem, dan pendidikan komputasi.',
    tags: ['acm', 'hci', 'komputer', 'pendidikan komputasi', 'sistem'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'springer',
    name: 'SpringerLink',
    kind: 'literasi',
    keeper: 'Springer Nature',
    url: 'https://link.springer.com',
    best: 'Buku & jurnal ilmiah; tinjauan pustaka mendalam.',
    tags: ['springer', 'buku', 'jurnal', 'tinjauan', 'review'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'sciencedirect',
    name: 'ScienceDirect',
    kind: 'literasi',
    keeper: 'Elsevier',
    url: 'https://www.sciencedirect.com',
    best: 'Teks penuh jurnal Elsevier; baca metode penelitian terperinci.',
    tags: ['sciencedirect', 'elsevier', 'teks penuh', 'metode', 'jurnal'],
    verified: '2026-12-10',
    state: 'bot-block',
  },
  {
    id: 'pubmed',
    name: 'PubMed',
    kind: 'literasi',
    keeper: 'NLM / NIH',
    url: 'https://pubmed.ncbi.nlm.nih.gov',
    best: 'Biomedis & kesehatan; rujukan untuk isu kesehatan mental.',
    tags: ['pubmed', 'kesehatan', 'medis', 'biomedis', 'psikologi', 'mental'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'arxiv',
    name: 'arXiv',
    kind: 'literasi',
    keeper: 'Cornell University',
    url: 'https://arxiv.org',
    best: 'Pratinjau riset AI/ML terbaru sebelum ditinjau sejawat.',
    tags: ['arxiv', 'preprint', 'ai', 'machine learning', 'terbaru'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'semantic',
    name: 'Semantic Scholar',
    kind: 'literasi',
    keeper: 'AI2',
    url: 'https://www.semanticscholar.org',
    best: 'Graf sitasi berbasis AI; menemukan karya rujukan cepat.',
    tags: ['semantic', 'sitasi', 'graf', 'referensi', 'literatur'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'openalex',
    name: 'OpenAlex',
    kind: 'literasi',
    keeper: 'OurResearch',
    url: 'https://openalex.org',
    best: 'Indeks terbuka bebas biaya; data bibliometri untuk analisis.',
    tags: ['openalex', 'bibliometri', 'terbuka', 'situs terbuka', 'analisis'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'core',
    name: 'CORE',
    kind: 'literasi',
    keeper: 'Open University',
    url: 'https://core.ac.uk',
    best: 'Repositori akses terbuka global; temukan naskah gratis.',
    tags: ['core', 'repositori', 'open access', 'gratis', 'naskah'],
    verified: '2026-12-10',
    state: 'ok',
  },

  // ── Data statistik resmi ──────────────────────────────────────
  {
    id: 'bps',
    name: 'BPS — Badan Pusat Statistik',
    kind: 'data',
    keeper: 'BPS Republik Indonesia',
    url: 'https://www.bps.go.id',
    best: 'Angka resmi nasional/daerah: demografi, ekonomi, pendidikan.',
    tags: ['bps', 'statistik', 'nasional', 'daerah', 'demografi', 'ekonomi', 'angka resmi'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'satudata',
    name: 'Satu Data Indonesia',
    kind: 'data',
    keeper: 'Kementerian Investasi/BKPM',
    url: 'https://data.go.id',
    best: 'Portal data terbuka pemerintah; dataset lintas kementerian.',
    tags: ['satu data', 'data terbuka', 'pemerintah', 'dataset', 'publik'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'datajakarta',
    name: 'Data Jakarta',
    kind: 'data',
    keeper: 'Pemprov DKI Jakarta',
    url: 'https://data.jakarta.go.id',
    best: 'Data wilayah Jakarta; konteks kampus & layanan publik perkotaan.',
    tags: ['jakarta', 'daerah', 'kota', 'perkotaan', 'layanan publik'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'brin',
    name: 'BRIN',
    kind: 'data',
    keeper: 'Badan Riset dan Inovasi Nasional',
    url: 'https://www.brin.go.id',
    best: 'Riset nasional & rujukan kebijakan ilmiah Indonesia.',
    tags: ['brin', 'riset', 'nasional', 'kebijakan', 'ilmiah'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'dikti_data',
    name: 'Data Kemdiktisaintek',
    kind: 'data',
    keeper: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    url: 'https://data.kemdiktisaintek.go.id',
    best: 'Statistik pendidikan tinggi Indonesia — relevan untuk isu kampus.',
    tags: ['pendidikan tinggi', 'kampus', 'dikti', 'perguruan tinggi', 'mahasiswa'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'worldbank',
    name: 'World Bank Open Data',
    kind: 'data',
    keeper: 'World Bank',
    url: 'https://data.worldbank.org',
    best: 'Indikator makro lintas negara; bila proposal membandingkan konteks.',
    tags: ['world bank', 'internasional', 'makro', 'indikator', 'perbandingan'],
    verified: '2026-12-10',
    state: 'ok',
  },

  // ── Dataset mentah untuk model ────────────────────────────────
  {
    id: 'kaggle',
    name: 'Kaggle',
    kind: 'dataset',
    keeper: 'Google',
    url: 'https://www.kaggle.com',
    best: 'Dataset siap pakai + notebook; cepat untuk prototipe model.',
    tags: ['kaggle', 'dataset', 'model', 'klasifikasi', 'prediksi', 'ml'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'uci',
    name: 'UCI Machine Learning Repository',
    kind: 'dataset',
    keeper: 'UC Irvine',
    url: 'https://archive.ics.uci.edu',
    best: 'Dataset klasik untuk benchmark & perbandingan algoritma.',
    tags: ['uci', 'benchmark', 'klasifikasi', 'dataset klasik', 'perbandingan'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    kind: 'dataset',
    keeper: 'Hugging Face, Inc.',
    url: 'https://huggingface.co',
    best: 'Dataset & model bahasa; relevan untuk RAG/LLM/multibahasa.',
    tags: ['huggingface', 'llm', 'rag', 'bahasa', 'model', 'multibahasa', 'transformer'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'zenodo',
    name: 'Zenodo',
    kind: 'dataset',
    keeper: 'CERN',
    url: 'https://zenodo.org',
    best: 'Repositori data dengan DOI — bisa dikutip dalam proposal.',
    tags: ['zenodo', 'doi', 'repositori', 'data', 'kutipan', 'sitasi'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'mendeley',
    name: 'Mendeley Data',
    kind: 'dataset',
    keeper: 'Elsevier',
    url: 'https://data.mendeley.com',
    best: 'Penyimpanan & berbagi data penelitian dengan tautan resmi.',
    tags: ['mendeley', 'data penelitian', 'berbagi data', 'repositori'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'figshare',
    name: 'figshare',
    kind: 'dataset',
    keeper: 'Digital Science',
    url: 'https://figshare.com',
    best: 'Publikasi data terbuka dengan identifikasi kutipan.',
    tags: ['figshare', 'data terbuka', 'kutipan', 'publikasi data'],
    verified: '2026-12-10',
    state: 'ok',
  },

  // ── Standar & kerangka metodologi ─────────────────────────────
  {
    id: 'prisma',
    name: 'PRISMA',
    kind: 'standar',
    keeper: 'PRISMA Group',
    url: 'https://www.prisma-statement.org',
    best: 'Pedoman pelaporan tinjauan pustaka sistematis / systematic mapping.',
    tags: ['prisma', 'slr', 'tinjauan pustaka', 'sistematis', 'metodologi', 'review'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'oecd',
    name: 'OECD AI Principles',
    kind: 'standar',
    keeper: 'OECD',
    url: 'https://oecd.ai',
    best: 'Prinsip tata kelola AI internasional; rujukan etika & transparansi.',
    tags: ['oecd', 'etika', 'tata kelola', 'governance', 'ai', 'transparansi', 'standar'],
    verified: '2026-12-10',
    state: 'ok',
  },
  {
    id: 'iso',
    name: 'ISO/IEC',
    kind: 'standar',
    keeper: 'ISO',
    url: 'https://www.iso.org',
    best: 'Standar manajemen mutu, keamanan informasi, dan sistem.',
    tags: ['iso', 'standar', 'mutu', 'keamanan informasi', 'sistem'],
    verified: '2026-12-10',
    state: 'ok',
  },
];

/**
 * Domain yang PERNAH dicoba tapi MATI — dicatat agar tidak dimasukkan lagi.
 * Diuji 10 Desember 2026: DNS tidak ditemukan / koneksi ditolak.
 */
export const DEAD_LINKS_LOG = [
  { url: 'https://garuda.kemdikbud.go.id', note: 'ENOTFOUND — domain tidak ada' },
  { url: 'https://garuda.kemdiktisaintek.go.id', note: 'ECONNREFUSED' },
  { url: 'https://garuda.ristekdikti.go.id', note: 'ENOTFOUND — domain tidak ada' },
  { url: 'https://pdatin.kemdikbud.go.id', note: 'ENOTFOUND — domain tidak ada' },
];

export const SOURCE_BY_ID: Record<string, DataSource> = DATA_SOURCES.reduce(
  (acc, s) => ({ ...acc, [s.id]: s }),
  {} as Record<string, DataSource>,
);

export const KIND_LABEL: Record<SourceKind, string> = {
  literasi: 'Literasi & Publikasi',
  data: 'Data Statistik Resmi',
  dataset: 'Dataset Mentah',
  standar: 'Standar & Metodologi',
};
