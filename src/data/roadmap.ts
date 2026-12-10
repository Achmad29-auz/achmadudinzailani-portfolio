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
  { id: 'riset', label: 'Riset & Publikasi', color: '#B6252A' },
  { id: 'produk', label: 'Produk & Hilirisasi', color: '#9C4A2E' },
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
      'Tiga arah riset dibuktikan lewat publikasi, hibah, dan platform yang sudah hidup. Selaras fase TUJ 2026: Foundation & Acceleration.',
    color: '#B6252A',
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
        pillar: 'produk',
        title: 'Karya Konselor Digital tercatat di AILO (2025)',
        desc: 'Profil AILO Achmad Udin Zailani mencatat Aplikasi Konselor Digital — fondasi jalur wellbeing yang tetap psychoeducation dengan guardrail manusia.',
        output: 'Entri karya terverifikasi di profil AILO',
        state: 'sudah',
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
      'Beralih dari bukti awal ke validasi pengguna nyata — sejalan fokus WEF Future of Jobs 2027 dan fase TUJ 2027: Growth & Expansion.',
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
      'Pilot yang terbukti dinaikkan skala: layanan kampus, UMKM, dan sekolah — menuju fase TUJ 2028: National Excellent Achievement.',
    color: '#9C4A2E',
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

/**
 * Penyelarasan berlapis: Dunia → Nasional → Telkom University →
 * Direktorat Kampus Jakarta / KK Insight → Pribadi.
 * Semua URL diverifikasi dapat diakses 10 Des 2026 (fetch langsung).
 */
export interface AlignmentLayer {
  level: string;
  title: string;
  desc: string;
  sourceLabel: string;
  sourceUrl: string;
  color: string;
}

export const ALIGNMENT_LAYERS: AlignmentLayer[] = [
  {
    level: 'Dunia',
    title: 'Tren & standar global',
    desc: 'WEF: keterampilan AI tumbuh tercepat menuju 2030. UNESCO: GenAI pendidikan harus human-centred & inklusif. NIST AI RMF: Govern–Map–Measure–Manage. WHO 2026: wellbeing wajib co-design klinisi.',
    sourceLabel: 'WEF Future of Jobs 2025 (PDF)',
    sourceUrl: 'https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2025.pdf',
    color: '#33526B',
  },
  {
    level: 'Nasional',
    title: 'RPJMN 2025–2029 & Peta Jalan Riset 2026–2045',
    desc: 'PN2 kemandirian via ekonomi digital · PN3 lapangan kerja berkualitas & kewirausahaan · PN4 SDM, sains-teknologi, pendidikan, kesehatan. Layanan publik digital harus cepat–tepat–terjangkau serta transparan–inklusif–efisien; Stranas KA memprioritaskan reformasi birokrasi, kesehatan, dan pendidikan-riset (UMKM: pendukung). Peta Jalan Riset 2026–2045 Fase 1 (2026–2029) saat ini berstatus konsultasi publik.',
    sourceLabel: 'BRIN — Peta Jalan Riset Nasional 2026',
    sourceUrl:
      'https://brin.go.id/press-release/127909/brin-ministry-of-higher-education-science-and-technology-open-public-consultation-on-the-2026-edition-of-the-national-strategic-research-roadmap-and-agenda',
    color: '#0F766E',
  },
  {
    level: 'Telkom University',
    title: 'Renstra 2024–2028 — National Excellence berbasis SAFE AI',
    desc: 'Visi 2028: National Excellence Entrepreneurial University berbasis SAFE AI yang berkontribusi pada SDG. Milestone: 2026 innovation excellence → 2027 partnership excellence → 2028 national excellence.',
    sourceLabel: 'Visi, Misi & Tujuan Telkom University',
    sourceUrl: 'https://telkomuniversity.ac.id/en/vision-mission-and-goal/',
    color: '#B6252A',
  },
  {
    level: 'Kampus Jakarta',
    title: 'Direktorat Kampus Jakarta — rumah KK Insight',
    desc: 'Renstra Direktorat TUJ 2024–2028 (Rolling Out 2025, disahkan 17 Jun 2026): visi National Excellent Entrepreneurial berbasis SAFE AI di ekosistem urban menuju 2028; roadmap TUJ 2026 Foundation & Acceleration → 2027 Growth & Expansion → 2028 National Excellent Achievement, berfokus Creative Industries, Digital Economy, Entrepreneurship. Achmad tersurat dalam tim penyusun sebagai Ketua Kelompok Keahlian.',
    sourceLabel: 'Visi & Misi Telkom University Jakarta',
    sourceUrl:
      'https://jakarta.telkomuniversity.ac.id/visi-misi-dan-tujuan-telkom-university-jakarta/',
    color: '#9C4A2E',
  },
  {
    level: 'KK Insight',
    title: 'Roadmap Penelitian & Abdimas 2026–2030',
    desc: 'Visi: inovasi digital yang cerdas, aman, berpusat pada manusia. Roadmap KK Insight berlandaskan SAFE AI (Sustainable · Accountable · Fair · Explainable) & prioritas riset nasional; abdimas berfokus SDG dan pemberdayaan masyarakat digital.',
    sourceLabel: 'KK Insight — Telkom University Jakarta',
    sourceUrl: 'https://kk-insight-jkt.telkomuniversity.ac.id/',
    color: '#6D28D9',
  },
  {
    level: 'Pribadi',
    title: 'Achmad Udin Zailani — Ketua KK Insight',
    desc: 'Roadmap pribadi ini adalah turunan yang terukur dari lapis di atasnya: tiga arah riset, proyek TanyaKampus–SahabatTenang–UMKM Co-Pilot, platform Pembimbingan, dan tim Agent AI human-in-the-loop.',
    sourceLabel: 'Tiga arah riset (section Riset)',
    sourceUrl: '#riset',
    color: '#2D2020',
  },
];

/** Pemetaan ke target SDG resmi (sdgs.un.org). Warna = warna resmi SDG. */
export interface SdgGoal {
  goal: number;
  name: string;
  color: string;
  targets: { code: string; label: string }[];
  contribution: string;
}

export const SDG_GOALS: SdgGoal[] = [
  {
    goal: 3,
    name: 'Good Health & Well-Being',
    color: '#4C9F38',
    targets: [{ code: '3.4', label: 'Kesehatan mental & kesejahteraan dipromosikan' }],
    contribution: 'Kontribusi lokal terukur (indikator global 3.4.1/3.4.2 tetap level negara): perubahan skor kesejahteraan pra–pasca & rujukan aman SahabatTenang, co-design klinisi — bukan diagnosis.',
  },
  {
    goal: 4,
    name: 'Quality Education',
    color: '#C5192D',
    targets: [
      { code: '4.3', label: 'Akses setara ke pendidikan tersier berkualitas' },
      { code: '4.4', label: 'Keterampilan relevan kerja & kewirausahaan (indikator 4.4.1: keterampilan TIK)' },
      { code: '4.7', label: 'Keterampilan pembangunan berkelanjutan dalam kurikulum' },
    ],
    contribution: 'FR-OBE, rubrik Pembimbingan, dan literasi AI mahasiswa–dosen–UMKM.',
  },
  {
    goal: 8,
    name: 'Decent Work & Economic Growth',
    color: '#A21942',
    targets: [{ code: '8.3', label: 'UMKM tumbuh & formal melalui kewirausahaan dan inovasi' }],
    contribution: 'Proksi lokal 8.3: UMKM mitra yang aktif memakai alat AI dan bertahan ≥3 bulan (indikator global 8.3.1 adalah proporsi kerja informal).',
  },
  {
    goal: 9,
    name: 'Industry, Innovation & Infrastructure',
    color: '#FD6925',
    targets: [
      { code: '9.5', label: 'Riset ilmiah & inovasi ditingkatkan (kontribusi ekosistem)' },
    ],
    contribution: 'RAG teraudit, SmartBell IoT, dan Smart Weather Station (IPRG UMT) sebagai kontribusi ekosistem inovasi — bukan klaim mengubah belanja R&D nasional (9.5.1).',
  },
  {
    goal: 16,
    name: 'Peace, Justice & Strong Institutions',
    color: '#00689D',
    targets: [{ code: '16.6', label: 'Lembaga efektif, akuntabel & transparan' }],
    contribution: 'Jangkar terbersih untuk RAG layanan: kepuasan pengguna pasca-layanan (16.6.2 lokal), jawaban bersitasi, dan layanan cepat–tepat–terjangkau.',
  },
  {
    goal: 17,
    name: 'Partnerships for the Goals',
    color: '#19486A',
    targets: [
      { code: '17.16', label: 'Kemitraan multi-pemangku kepentingan yang efektif' },
      { code: '17.17', label: 'Kemitraan publik–swasta yang mendorong inovasi' },
    ],
    contribution: 'Proksi lokal 17.16: kemitraan aktif UMS/UMT/KK Insight/industri yang menghasilkan deliverable bersama (MoU tanpa deliverable tidak dihitung).',
  },
];

/**
 * KPI terukur per pilar. Ambang target numerik ditetapkan saat tinjauan
 * tahunan pertama (2027) bersama Achmad Udin Zailani — di sini definisi
 * indikator, cara ukur, dan sumber buktinya yang dikunci.
 */
export interface RoadmapKpi {
  pillar: RoadmapPillarId;
  indicator: string;
  measure: string;
  evidence: string;
}

export const ROADMAP_KPIS: RoadmapKpi[] = [
  {
    pillar: 'riset',
    indicator: 'Keterlacakan jawaban RAG',
    measure: '% benar jawaban bersitasi pada benchmark uji terkunci berversi (retrieval & groundedness terpisah, n & rubric tercatat) — target roadmap pribadi 2026: akurasi ≥85%',
    evidence: 'Laporan evaluasi bertanggal + versi dataset/model (2027 dst.)',
  },
  {
    pillar: 'riset',
    indicator: 'Luaran riset terverifikasi',
    measure: 'Jumlah artikel/prosiding terindeks',
    evidence: 'DOI · SINTA · Scopus · Google Scholar',
  },
  {
    pillar: 'produk',
    indicator: 'Mitra aktif memakai produk',
    measure: 'Jumlah mitra/pengguna aktif ≥ ambang pakai & bertahan ≥3 bulan — target roadmap pribadi: 1.000 pengguna (2026), 20 mitra (2027), 2.000 pengguna SahabatTenang (2028); untuk SahabatTenang: % selesai modul + kasus berisiko dirujuk (log teranonimkan)',
    evidence: 'Log platform + konfirmasi mitra · SINTA Abdimas',
  },
  {
    pillar: 'produk',
    indicator: 'Teknologi terpasang & beroperasi',
    measure: 'Jumlah instalasi (IoT, dashboard, asisten) yang beroperasi terverifikasi — target roadmap pribadi: mencapai TRL 7 pada fase hilirisasi (2029)',
    evidence: 'Dokumentasi penerapan · laporan abdimas · SINTA',
  },
  {
    pillar: 'didik',
    indicator: 'Mahasiswa terlayani tepat waktu',
    measure: 'Jumlah mahasiswa menyelesaikan milestone bimbingan sesuai jadwal (definisi “tepat waktu” = kalender akademik) + median skor selaras cohort (agregat)',
    evidence: 'Log platform Pembimbingan (agregat, tanpa data pribadi)',
  },
  {
    pillar: 'didik',
    indicator: 'Keterampilan TIK peserta naik',
    measure: '% peserta mencapai kriteria keterampilan TIK/AI pada uji pra–pasca, disagregasi gender/disabilitas/wilayah (selaras 4.4.1 & 4.5.1 lokal)',
    evidence: 'Hasil asesmen modul literasi AI',
  },
  {
    pillar: 'kolab',
    indicator: 'Kemitraan aktif dengan deliverable selesai',
    measure: 'Jumlah kemitraan dengan deliverable bersama selesai dalam tahun berjalan (MoU tanpa deliverable tidak dihitung)',
    evidence: 'Publikasi/produk/layanan bersama · berita resmi institusi',
  },
  {
    pillar: 'kolab',
    indicator: 'Pendanaan kolaborasi eksternal terkelola',
    measure: 'Nilai (Rp/tahun) & jumlah hibah/kerja sama eksternal terdanai untuk riset–abdimas bersama',
    evidence: 'Kontrak hibah/berita acara · SINTA',
  },
  {
    pillar: 'platform',
    indicator: 'Klaim situs terverifikasi',
    measure: '% tautan & angka kunci lulus audit A-05 (resolve + konsisten)',
    evidence: 'Log audit AgentTeam · cek berkala',
  },
  {
    pillar: 'platform',
    indicator: 'Kepuasan pengguna pasca-layanan',
    measure: '% pengguna puas + skor kepuasan Pembimbingan/layanan kampus, wajib laporkan n & response rate (proksi lokal 16.6.2)',
    evidence: 'Survei pasca-layanan berkala',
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
