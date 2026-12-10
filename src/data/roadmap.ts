/**
 * Roadmap Riset & Dampak 2026–2030.
 *
 * Semua milestone dibangun dari hal yang SUDAH tertulis di situs:
 *  - 3 arah riset (Research.tsx): HCAI/RAG, wellbeing, UMKM & pendidikan
 *  - proyek hilirisasi (Impact.tsx): TanyaKampus, LayananCerdas,
 *    SahabatTenang-ID/MY, UMKM Co-Pilot
 *  - hibah & kolaborasi (Recognition.tsx): IPRG UMT 2026, UMS, SmartBell IoT
 *  - agenda kurikulum (WeF.tsx): AI-integrated curriculum, FR-OBE,
 *    Graduate Skills Passport, lifelong learning
 *  - platform (Pembimbingan.tsx, AgentTeam.tsx)
 *
 * Status dibedakan tegas: 'sudah' & 'berjalan' hanya untuk yang sudah
 * tertulis di situs; sisanya 'target' (rencana — dapat disesuaikan
 * Achmad Udin Zailani).
 */

export type RoadmapPillarId = 'riset' | 'produk' | 'didik' | 'kolab' | 'platform';

export interface RoadmapPillar {
  id: RoadmapPillarId;
  label: string;
  color: string;
}

export const ROADMAP_PILLARS: RoadmapPillar[] = [
  { id: 'riset', label: 'Riset & Publikasi', color: '#C8102E' },
  { id: 'produk', label: 'Produk & Hilirisasi', color: '#B45F3C' },
  { id: 'didik', label: 'Pendidikan & Pembimbingan', color: '#0F766E' },
  { id: 'kolab', label: 'Kolaborasi & Reputasi', color: '#33526B' },
  { id: 'platform', label: 'Agent AI & Web Personal', color: '#6D28D9' },
];

export const PILLAR_BY_ID: Record<RoadmapPillarId, RoadmapPillar> =
  ROADMAP_PILLARS.reduce(
    (acc, p) => ({ ...acc, [p.id]: p }),
    {} as Record<RoadmapPillarId, RoadmapPillar>,
  );

export type MilestoneState = 'sudah' | 'berjalan' | 'target';

export const STATE_LABEL: Record<MilestoneState, string> = {
  sudah: 'Sudah berjalan',
  berjalan: 'Sedang berjalan',
  target: 'Target',
};

export interface Milestone {
  pillar: RoadmapPillarId;
  title: string;
  desc: string;
  output: string;
  state: MilestoneState;
}

export interface RoadmapYear {
  year: number;
  theme: string;
  short: string;
  tagline: string;
  color: string;
  milestones: Milestone[];
}

export const ROADMAP: RoadmapYear[] = [
  {
    year: 2026,
    theme: 'Fondasi & Bukti Awal',
    short: 'Fondasi',
    tagline:
      'Tiga arah riset dibuktikan lewat publikasi, hibah, dan platform yang sudah hidup.',
    color: '#C8102E',
    milestones: [
      {
        pillar: 'riset',
        title: 'Publikasi RAG layanan kampus (Sinkron, 2026)',
        desc: 'Chatbot akademik RAG dengan jawaban berbasis sumber yang transparan dan bisa diaudit.',
        output: 'Artikel terbit + DOI resmi',
        state: 'sudah',
      },
      {
        pillar: 'riset',
        title: 'Kolaborasi riset bersama UMS terbit',
        desc: 'Karya adaptif budaya untuk kecemasan (JADS) dan komputasi hemat (JQAI) bersama mitra Malaysia.',
        output: 'Dua keluaran terindeks ber-DOI',
        state: 'sudah',
      },
      {
        pillar: 'produk',
        title: 'IPRG 2026 bersama UMT dimulai',
        desc: 'Smart Weather Station untuk penilaian energi terbarukan real-time dengan dashboard analitik AI.',
        output: 'Kolaborasi internasional berjalan',
        state: 'berjalan',
      },
      {
        pillar: 'produk',
        title: 'SmartBell IoT di SDIT Al Fatih (Ketua)',
        desc: 'Otomatisasi jadwal akademik dan efisiensi manajemen waktu sekolah berbasis IoT.',
        output: 'Penerapan teknologi tepat guna',
        state: 'berjalan',
      },
      {
        pillar: 'didik',
        title: 'Platform Pembimbingan TA/PKM tayang',
        desc: 'Mahasiswa mengirim draf, menerima skor selaras, judul alternatif, dan sumber data valid.',
        output: 'Dashboard analisis + penyimpanan server',
        state: 'sudah',
      },
      {
        pillar: 'platform',
        title: 'AgentTeam human-in-the-loop di web',
        desc: 'Lima agent A-01…A-05 dengan SOP terdokumentasi, gerbang persetujuan manusia, dan notifikasi WhatsApp sebelum publish.',
        output: 'Pipeline konten terverifikasi + SOP tim',
        state: 'sudah',
      },
    ],
  },
  {
    year: 2027,
    theme: 'Validasi & Tahun Keterampilan',
    short: 'Validasi',
    tagline:
      'Beralih dari bukti awal ke validasi pengguna nyata — sejalan fokus WEF Future of Jobs 2027.',
    color: '#D4845F',
    milestones: [
      {
        pillar: 'riset',
        title: 'Evaluasi RAG oleh pengguna nyata',
        desc: 'Uji TanyaKampus dengan pertanyaan nyata pengguna kampus; metrik retrieval dan groundedness dilaporkan terpisah.',
        output: 'Laporan evaluasi dua lapis + naskah lanjutan',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'Pilot SahabatTenang-ID/MY',
        desc: 'Uji konten psychoeducation adaptif budaya ID/MY dengan review manusia, checklist etika/privasi, dan batas tegas bukan-diagnosis.',
        output: 'Pilot terbatas + checklist etika',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'Uji UMKM Co-Pilot yang compute-aware',
        desc: 'Asisten digital hemat komputasi diuji pada UMKM mitra agar adopsi ringan biaya.',
        output: 'Bukti pakai pada mitra UMKM',
        state: 'target',
      },
      {
        pillar: 'didik',
        title: 'Blueprint FR-OBE & Skills Passport',
        desc: 'Petakan capaian belajar ke tiga dimensi FR-OBE dan terapkan sebagai rubrik penilaian pada platform Pembimbingan.',
        output: 'Blueprint + rubrik FR-OBE di Pembimbingan',
        state: 'target',
      },
      {
        pillar: 'kolab',
        title: 'Luaran bersama IPRG UMT',
        desc: 'Dashboard cuaca–energi AI bersama UMT dipublikasikan/dipamerkan sebagai bukti kolaborasi.',
        output: 'Artikel/demo bersama antarnegara',
        state: 'target',
      },
      {
        pillar: 'platform',
        title: 'Agent AI makin terukur',
        desc: 'Log tinjauan manusia dan audit tautan (A-05) dijadikan skor kualitas konten berkala.',
        output: 'Scorecard kualitas rilis web',
        state: 'target',
      },
    ],
  },
  {
    year: 2028,
    theme: 'Skala & Hilirisasi',
    short: 'Skala',
    tagline:
      'Pilot yang terbukti dinaikkan skala: layanan kampus, UMKM, dan sekolah.',
    color: '#B45F3C',
    milestones: [
      {
        pillar: 'riset',
        title: 'Benchmark RAG berbahasa Indonesia',
        desc: 'Kumpulan tanya-jawab kampus terkurasi; uji dokumen kadaluarsa & prompt injection dilaporkan sebagai metrik keamanan setara akurasi.',
        output: 'Benchmark publik + paper pendamping',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'TanyaKampus multi-layanan',
        desc: 'Perluasan dari informasi akademik ke kemahasiswaan; pola RAG teraudit digeneralisasi ke LayananCerdas.',
        output: 'Deployment unit layanan kampus',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'Paket literasi AI untuk UMKM',
        desc: 'Modul + asisten compute-aware (LayananCerdas) yang bisa dipakai tanpa tim teknis besar.',
        output: 'Modul adopsi + mitra UMKM aktif',
        state: 'target',
      },
      {
        pillar: 'didik',
        title: 'Kurikulum AI-integrated & reskilling dosen',
        desc: 'AI menyatu ke proses belajar (bukan sekadar mata kuliah AI) disertai peningkatan dosen.',
        output: 'Modul ajar + program reskilling',
        state: 'target',
      },
      {
        pillar: 'kolab',
        title: 'Publikasi bersama UMS–UMT berlanjut',
        desc: 'Jalur kolaborasi dua arah Indonesia–Malaysia pada wellbeing dan AI hemat komputasi.',
        output: 'Manuskrip bersama berikutnya',
        state: 'target',
      },
      {
        pillar: 'platform',
        title: 'Pembimbingan untuk satu angkatan',
        desc: 'Analisis agregat cohort (tanpa data pribadi) membantu dosen melihat pola kebutuhan bimbingan.',
        output: 'Dashboard pendamping angkatan',
        state: 'target',
      },
    ],
  },
  {
    year: 2029,
    theme: 'Kepemimpinan & Ekosistem',
    short: 'Kepemimpinan',
    tagline:
      'Dari penghasil bukti menjadi rujukan: standar evaluasi, komunitas, dan KK Insight.',
    color: '#33526B',
    milestones: [
      {
        pillar: 'riset',
        title: 'Definisi operasional SAFE AI',
        desc: 'Satukan prinsip yang tersebar — transparansi, privasi, auditabilitas, human-in-the-loop — menjadi definisi & panduan evaluasi RAG yang bisa diadopsi unit lain.',
        output: 'Dokumen SAFE AI + panduan terbuka',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'Studi dampak kesejahteraan jangka awal',
        desc: 'Evaluasi SahabatTenang bersama klinisi (co-design) termasuk indikator ketergantungan emosional — tetap psychoeducation, bukan terapi.',
        output: 'Bukti dampak awal dua negara (ID/MY)',
        state: 'target',
      },
      {
        pillar: 'didik',
        title: 'Skills Passport portabel terverifikasi',
        desc: 'Bukti keterampilan lulusan yang bisa dibawa lintas kampus & industri (FR-OBE).',
        output: 'Prototipe lintas prodi',
        state: 'target',
      },
      {
        pillar: 'kolab',
        title: 'Konsorsium riset KK Insight ID–MY',
        desc: 'Topik bergilir bersama UMS & UMT dengan proposal pendanaan bersama.',
        output: 'Proposal konsorsium diajukan',
        state: 'target',
      },
      {
        pillar: 'platform',
        title: 'Web personal sebagai living lab',
        desc: 'Publikasi, hibah, dan proyek diperbarui berkala; A-05 mengaudit kebaruan angka & tautan.',
        output: 'Scorecard kebaruan konten',
        state: 'target',
      },
    ],
  },
  {
    year: 2030,
    theme: 'Konsolidasi & Dampak Berkelanjutan',
    short: 'Konsolidasi',
    tagline:
      'Lima tahun dibuktikan, diregenerasi, dan diserahkan sebagai agenda berikut.',
    color: '#0F766E',
    milestones: [
      {
        pillar: 'riset',
        title: 'Sintesis lima tahun & agenda 2031–2035',
        desc: 'Retrospektif visual 2026–2030 atas tiga arah riset: apa terbukti, apa berhenti, dan agenda periode berikut.',
        output: 'Peta riset 5 tahun + roadmap berikut',
        state: 'target',
      },
      {
        pillar: 'produk',
        title: 'Keberlanjutan produk terpilih',
        desc: 'Model layanan berkelanjutan untuk produk yang terbukti dipakai kampus/UMKM/sekolah.',
        output: 'Unit layanan mandiri terpilih',
        state: 'target',
      },
      {
        pillar: 'didik',
        title: 'Komunitas alumni pembimbingan',
        desc: 'Alumni TA/PKM menjadi jejaring riset & industri yang melanjutkan budaya riset KK Insight.',
        output: 'Komunitas mentee lintas angkatan',
        state: 'target',
      },
      {
        pillar: 'kolab',
        title: 'Jejaring internasional institusional',
        desc: 'Kolaborasi ID–MY–Asia dilembagakan: pertukaran riset, mahasiswa, dan publikasi bersama.',
        output: 'Kerja sama institusional formal',
        state: 'target',
      },
      {
        pillar: 'platform',
        title: 'Arsip terbuka & materi literasi AI',
        desc: 'Dataset anonim, materi ajar, dan panduan Agent AI disimpan terbuka— siap dipakai ulang.',
        output: 'Repositori publik berkelanjutan',
        state: 'target',
      },
    ],
  },
];

/**
 * Sumber tren eksternal yang dipakai menyelaraskan roadmap.
 * Diakses 10 Des 2026. OECD memblokir bot (403) tetapi hidup di browser
 * dan terindeks — pola yang sama dengan registri di dataSources.ts.
 */
export interface TrendSource {
  label: string;
  publisher: string;
  url: string;
  state: 'ok' | 'bot-block';
}

export const TREND_SOURCES: TrendSource[] = [
  {
    label: 'Future of Jobs Report 2025',
    publisher: 'World Economic Forum',
    url: 'https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf',
    state: 'ok',
  },
  {
    label: 'Guidance for Generative AI in Education & Research',
    publisher: 'UNESCO',
    url: 'https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research',
    state: 'ok',
  },
  {
    label: 'AI Risk Management Framework (Govern–Map–Measure–Manage)',
    publisher: 'NIST',
    url: 'https://www.nist.gov/itl/ai-risk-management-framework',
    state: 'ok',
  },
  {
    label: 'Towards Responsible AI for Mental Health & Well-Being',
    publisher: 'WHO (20 Mar 2026)',
    url: 'https://www.who.int/philippines/news/detail-global/20-03-2026-towards-responsible-ai-for-mental-health-and-well-being--experts-chart-a-way-forward',
    state: 'ok',
  },
  {
    label: 'RAG Evaluation in the Era of LLMs: A Comprehensive Survey',
    publisher: 'arXiv:2504.14891',
    url: 'https://arxiv.org/abs/2504.14891',
    state: 'ok',
  },
  {
    label: 'AI Adoption by SMEs (OECD Discussion Paper for the G7)',
    publisher: 'OECD (9 Des 2025)',
    url: 'https://www.oecd.org/en/publications/ai-adoption-by-small-and-medium-sized-enterprises_426399c1-en.html',
    state: 'bot-block',
  },
];

/** Prasyarat & pagar pengaman yang dijaga di semua fase. */
export const ROADMAP_GUARDRAILS = [
  {
    title: 'Bukti sebelum klaim',
    desc: 'Setiap milestone hanya naik status bila ada luaran terverifikasi (DOI, SINTA, berita resmi, atau data uji).',
  },
  {
    title: 'Etika & privasi wellbeing',
    desc: 'SahabatTenang tetap psychoeducation — bukan diagnosis/terapi; data sensitif tidak keluar dari persetujuan eksplisit.',
  },
  {
    title: 'Manusia tetap penentu',
    desc: 'Agent AI menyiapkan analisis; persetujuan Achmad Udin Zailani tetap gerbang sebelum publikasi (A-01…A-05).',
  },
  {
    title: 'Tinjau ulang tahunan',
    desc: 'Roadmap ditinjau tiap akhir tahun: milestone yang meleset diganti/digeser secara terbuka, bukan dihapus diam-diam.',
  },
];
