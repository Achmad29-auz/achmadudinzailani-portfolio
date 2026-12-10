/**
 * Teks lokalisasi Roadmap untuk English (en) & Bahasa Melayu (ms),
 * sejajar per indeks dengan src/data/roadmap.ts (Bahasa Indonesia).
 * Warna, pilar, dan status milestone tetap diambil dari data dasar.
 */

export interface LocaleRoadmapText {
  pillars: string[];
  years: {
    theme: string;
    short: string;
    tagline: string;
    milestones: { title: string; desc: string; output: string }[];
  }[];
  alignment: { title: string; desc: string }[];
  sdg: { contribution: string; targetLabels: string[] }[];
  kpis: { indicator: string; measure: string; evidence: string }[];
  guardrails: { title: string; desc: string }[];
}

export const ROADMAP_LOCALES: Record<'en' | 'ms', LocaleRoadmapText> = {
  en: {
    pillars: [
      'Research & Publications',
      'Products & Downstreaming',
      'Education & Mentoring',
      'Collaboration & Reputation',
      'AI Agents & Personal Web',
    ],
    years: [
      {
        theme: 'Foundation & Initial Evidence',
        short: 'Foundation',
        tagline:
          'Three research directions evidenced through publications, grants, and a live platform. Aligned with TUJ 2026: Foundation & Acceleration.',
        milestones: [
          { title: 'RAG campus-service publication (Sinkron, 2026)', desc: 'Transparent, auditable academic RAG chatbot with source-grounded answers.', output: 'Published article + official DOI' },
          { title: 'Joint UMS research published', desc: 'Culturally adaptive anxiety framework (JADS) and compute-efficient optimization (JQAI) with Malaysian partners.', output: 'Two DOI-indexed outputs' },
          { title: 'IPRG 2026 with UMT begins', desc: 'Smart Weather Station for real-time renewable-energy assessment with an AI analytics dashboard.', output: 'International collaboration underway' },
          { title: 'SmartBell IoT at SDIT Al Fatih (Chair)', desc: 'IoT-based academic-schedule automation and time-management efficiency.', output: 'Appropriate-technology deployment' },
          { title: 'Digital Counselor work recorded at AILO (2025)', desc: 'The AILO profile lists the Digital Counselor app — a wellbeing foundation that remains psychoeducation with human guardrails.', output: 'Verified entry on the AILO profile' },
          { title: 'TA/PKM Mentoring platform goes live', desc: 'Students submit drafts and receive alignment scores, alternative titles, and valid data sources.', output: 'Analysis dashboard + server storage' },
          { title: 'Human-in-the-loop AgentTeam on the web', desc: 'Five agents A-01…A-05 with a documented SOP, human-approval gate, and WhatsApp notification before publishing.', output: 'Verified content pipeline + team SOP' },
        ],
      },
      {
        theme: 'Validation & Skills Year',
        short: 'Validation',
        tagline:
          'From initial evidence to real-user validation — aligned with the WEF Future of Jobs 2027 focus and TUJ 2027: Growth & Expansion.',
        milestones: [
          { title: 'Real-user RAG evaluation', desc: 'Test TanyaKampus traceability & answer accuracy on real campus questions; retrieval and groundedness reported separately.', output: 'Two-layer evaluation report + follow-up manuscript' },
          { title: 'SahabatTenang-ID/MY pilot', desc: 'Test culturally adaptive psychoeducation (ID/MY) with human review, an ethics/privacy checklist, and a strict not-diagnosis boundary.', output: 'Limited pilot + ethics checklist' },
          { title: 'Compute-aware UMKM Co-Pilot trial', desc: 'Digital assistant trialled with partner MSMEs so adoption stays low-cost.', output: 'Real-use evidence from MSME partners' },
          { title: 'FR-OBE blueprint & Skills Passport', desc: 'Map learning outcomes to the three FR-OBE dimensions and adopt them as a rubric in the Mentoring platform.', output: 'Blueprint + FR-OBE rubric in Mentoring' },
          { title: 'Joint IPRG UMT outputs', desc: 'The joint AI weather–energy dashboard is published/exhibited as collaboration evidence.', output: 'Joint article/demo across countries' },
          { title: 'More measurable AI agents', desc: 'Human-review logs and link audits (A-05) become a periodic content-quality scorecard.', output: 'Web-release quality scorecard' },
        ],
      },
      {
        theme: 'Scale & Downstreaming',
        short: 'Scale',
        tagline:
          'Proven pilots scale up: campus services, MSMEs, and schools — toward TUJ 2028: National Excellent Achievement.',
        milestones: [
          { title: 'Indonesian RAG benchmark', desc: 'A curated campus Q&A set; stale-document and prompt-injection tests reported as security metrics equal to accuracy.', output: 'Public benchmark + companion paper' },
          { title: 'Multi-service TanyaKampus', desc: 'Expansion from academic information to student services; the audited RAG pattern is generalised to LayananCerdas.', output: 'Deployment in a campus service unit' },
          { title: 'MSME AI-literacy package', desc: 'Modules + a compute-aware assistant (LayananCerdas) usable without a large technical team.', output: 'Adoption module + active MSME partners' },
          { title: 'AI-integrated curriculum & lecturer reskilling', desc: 'AI woven into learning (not just an AI course), accompanied by lecturer upskilling.', output: 'Teaching modules + reskilling programme' },
          { title: 'Continued UMS–UMT joint publications', desc: 'Two-way Indonesia–Malaysia collaboration on wellbeing and compute-efficient AI.', output: 'Next joint manuscripts' },
          { title: 'Mentoring for a whole cohort', desc: 'Aggregate cohort analytics (no personal data) help lecturers spot mentoring-need patterns.', output: 'Cohort mentoring dashboard' },
        ],
      },
      {
        theme: 'Leadership & Ecosystem',
        short: 'Leadership',
        tagline:
          'From evidence producer to reference point: standards, community, and KK Insight leadership.',
        milestones: [
          { title: 'Operational SAFE AI definition', desc: 'Unify scattered principles — transparency, privacy, auditability, human-in-the-loop — into a usable definition and RAG evaluation guide other units can adopt.', output: 'SAFE AI document + open guide' },
          { title: 'Early wellbeing impact study', desc: 'Evaluate SahabatTenang with clinicians (co-design), including emotional-dependence indicators — psychoeducation, not therapy.', output: 'Early impact evidence in two countries (ID/MY)' },
          { title: 'Portable verified Skills Passport', desc: 'Graduate skills evidence that travels across campuses and industry (FR-OBE).', output: 'Cross-programme prototype' },
          { title: 'KK Insight ID–MY research consortium', desc: 'Rotating topics with UMS & UMT and joint funding proposals.', output: 'Joint consortium proposal submitted' },
          { title: 'Web as a living lab', desc: 'Publications, grants, and projects updated periodically; A-05 audits the freshness of numbers and links.', output: 'Content-freshness scorecard' },
        ],
      },
      {
        theme: 'Consolidation & Sustainable Impact',
        short: 'Consolidation',
        tagline:
          'Five years evidenced, regenerated, and handed over as the next agenda.',
        milestones: [
          { title: 'Five-year synthesis & 2031–2035 agenda', desc: 'A visual retrospective of 2026–2030 across the three directions: what proved, what stopped, and the next steps.', output: '5-year research map + next roadmap' },
          { title: 'Sustainability of selected products', desc: 'A sustainable service model for products proven in campus/MSME/school use.', output: 'Self-sustaining selected service unit' },
          { title: 'Mentoring alumni community', desc: 'TA/PKM alumni become a research & industry network continuing KK Insight’s research culture.', output: 'Cross-cohort mentee community' },
          { title: 'Institutional international network', desc: 'Indonesia–Malaysia–Asia collaboration is institutionalised: research, student exchange, joint publications.', output: 'Formal institutional partnerships' },
          { title: 'Open archive & AI-literacy materials', desc: 'Anonymised datasets, teaching materials, and AI-agent guides openly archived for reuse.', output: 'Sustainable public repository' },
        ],
      },
    ],
    alignment: [
      { title: 'Global trends & standards', desc: 'WEF: AI skills grow fastest toward 2030. UNESCO: GenAI in education must be human-centred and inclusive. NIST AI RMF: Govern–Map–Measure–Manage. WHO 2026: wellbeing requires clinician co-design.' },
      { title: 'RPJMN 2025–2029 & Research Roadmap 2026–2045', desc: 'PN2 independence via the digital economy · PN3 quality jobs & entrepreneurship · PN4 human resources, science-technology, education, health. Public digital services must be fast–accurate–affordable and transparent–inclusive–efficient; Stranas KA prioritises bureaucratic reform, health services, and education-research (MSMEs: supporting). The 2026–2045 Strategic Research Roadmap Phase 1 (2026–2029) is currently in public consultation.' },
      { title: 'Telkom University Renstra 2024–2028 — National Excellence on SAFE AI', desc: '2028 vision: a SAFE AI-based National Excellence Entrepreneurial University contributing to the SDGs. Milestones: 2026 innovation excellence → 2027 partnership excellence → 2028 national excellence.' },
      { title: 'Jakarta Campus Directorate — home of KK Insight', desc: 'TUJ Renstra 2024–2028 (Rolling Out 2025, ratified 17 Jun 2026): a SAFE AI National Excellence Entrepreneurial vision in an urban ecosystem toward 2028; TUJ roadmap 2026 Foundation & Acceleration → 2027 Growth & Expansion → 2028 National Excellent Achievement, focusing on Creative Industries, Digital Economy, and Entrepreneurship. Achmad is named in the drafting team as Expertise Group Chair.' },
      { title: 'KK Insight Research & Community-Service Roadmaps 2026–2030', desc: 'Vision: intelligent, safe, human-centred digital innovation. KK Insight’s roadmaps rest on SAFE AI (Sustainable · Accountable · Fair · Explainable) & national research priorities; community service focuses on the SDGs and digital-community empowerment.' },
      { title: 'Personal — Achmad Udin Zailani, Chair of KK Insight', desc: 'This personal roadmap is the measured derivative of the layers above: three research directions, the TanyaKampus–SahabatTenang–UMKM Co-Pilot projects, the Mentoring platform, and the human-in-the-loop AI agent team.' },
    ],
    sdg: [
      { contribution: 'Measured local contribution (global indicators 3.4.1/3.4.2 stay national-level): pre/post wellbeing-score change & safe referrals in SahabatTenang, co-designed with clinicians — not diagnosis.', targetLabels: ['Mental health and well-being promoted'] },
      { contribution: 'FR-OBE, the Mentoring rubric, and AI literacy for students–lecturers–MSMEs.', targetLabels: ['Equal access to quality tertiary education', 'Relevant skills (incl. ICT) for employment & entrepreneurship', 'Skills for sustainable development in curricula'] },
      { contribution: 'Local proxy for 8.3: partner MSMEs actively using AI tools and sustained ≥3 months (global indicator 8.3.1 is the informal-employment share).', targetLabels: ['Formalisation & growth of MSMEs through entrepreneurship'] },
      { contribution: 'Audited RAG, SmartBell IoT, and the Smart Weather Station (IPRG UMT) as ecosystem-innovation contributions — not a claim to move national R&D spending (9.5.1).', targetLabels: ['Scientific research & innovation enhanced (ecosystem contribution)'] },
      { contribution: 'Cleanest anchor for service RAG: post-service user satisfaction (local 16.6.2), cited answers, and fast–accurate–affordable service.', targetLabels: ['Effective, accountable & transparent institutions'] },
      { contribution: 'Local proxy for 17.16: active UMS/UMT/KK Insight/industry partnerships producing joint deliverables (MoU without deliverables does not count).', targetLabels: ['Effective multi-stakeholder partnerships', 'Public–private partnerships driving innovation'] },
    ],
    kpis: [
      { indicator: 'RAG answer traceability', measure: '% correct cited answers on a locked, versioned test benchmark (retrieval & groundedness separate, n & rubric recorded) — personal-roadmap 2026 target: ≥85% accuracy', evidence: 'Dated evaluation report + dataset/model versions (2027 onward)' },
      { indicator: 'Verified research outputs', measure: 'Number of indexed articles/proceedings', evidence: 'DOI · SINTA · Scopus · Google Scholar' },
      { indicator: 'Partners actively using products', measure: 'Partners (service units/MSMEs/schools) active ≥ usage threshold & sustained ≥3 months — personal targets: 1,000 users (2026), 20 partners (2027), 2,000 SahabatTenang users (2028); SahabatTenang: % completing modules + at-risk cases referred (anonymised logs)', evidence: 'Platform logs + partner confirmation · SINTA community service' },
      { indicator: 'Technology installed & operating', measure: 'Number of verified operating installations (IoT, dashboards, assistants) — personal target: TRL 7 by the downstreaming phase (2029)', evidence: 'Deployment documentation · community-service reports · SINTA' },
      { indicator: 'Students served on schedule', measure: 'Students completing mentoring milestones on schedule (on-time = academic calendar) + cohort median alignment score (aggregate)', evidence: 'Mentoring platform logs (aggregate, no personal data)' },
      { indicator: 'Participant ICT skills rising', measure: '% of participants reaching ICT/AI skill criteria on pre/post tests, disaggregated by gender/disability/region (local 4.4.1 & 4.5.1)', evidence: 'AI-literacy module assessment results' },
      { indicator: 'Partnerships with completed deliverables', measure: 'Partnerships with a joint deliverable completed in the year (MoU without deliverables does not count)', evidence: 'Joint publications/products/services · official institutional news' },
      { indicator: 'External collaboration funding managed', measure: 'Value (IDR/year) & number of funded external grants/partnerships for joint research–service', evidence: 'Grant contracts/handover records · SINTA' },
      { indicator: 'Verified site claims', measure: '% of site links & key figures passing A-05 audit (resolve + consistent)', evidence: 'AgentTeam audit logs · periodic checks' },
      { indicator: 'Post-service user satisfaction', measure: '% satisfied users + satisfaction score for Mentoring/campus services, always reporting n & response rate (local 16.6.2 proxy)', evidence: 'Periodic post-service surveys' },
    ],
    guardrails: [
      { title: 'Evidence before claims', desc: 'A milestone only changes status with verified output (DOI, SINTA, official news, or test data).' },
      { title: 'Wellbeing ethics & privacy', desc: 'SahabatTenang stays psychoeducation — not diagnosis/therapy; sensitive data never leaves explicit consent.' },
      { title: 'Humans still decide', desc: 'AI agents prepare analysis; Achmad Udin Zailani’s approval remains the gate before publication (A-01…A-05).' },
      { title: 'Annual review', desc: 'The roadmap is reviewed every year-end: missed milestones are replaced/shifted openly, never silently deleted.' },
    ],
  },
  ms: {
    pillars: [
      'Penyelidikan & Penerbitan',
      'Produk & Hilirisasi',
      'Pendidikan & Bimbingan',
      'Kerjasama & Reputasi',
      'Ejen AI & Web Peribadi',
    ],
    years: [
      {
        theme: 'Asas & Bukti Awal',
        short: 'Asas',
        tagline:
          'Tiga hala tuju penyelidikan dibuktikan melalui penerbitan, geran dan platform yang telah hidup. Selaras fasa TUJ 2026: Foundation & Acceleration.',
        milestones: [
          { title: 'Penerbitan RAG perkhidmatan kampus (Sinkron, 2026)', desc: 'Chatbot RAG akademik yang telus dan boleh diaudit dengan jawapan berasaskan sumber.', output: 'Artikel diterbitkan + DOI rasmi' },
          { title: 'Kerjasama penyelidikan UMS diterbitkan', desc: 'Rangka kerja kecemasan adaptif budaya (JADS) dan pengoptimuman cekap komputasi (JQAI) bersama rakan Malaysia.', output: 'Dua output terindeks DOI' },
          { title: 'IPRG 2026 bersama UMT bermula', desc: 'Stesen Cuaca Pintar untuk penilaian tenaga boleh baharu masa nyata dengan papan pemuka analitik AI.', output: 'Kerjasama antarabangsa sedang berjalan' },
          { title: 'SmartBell IoT di SDIT Al Fatih (Pengerusi)', desc: 'Automasi jadual akademik dan kecekapan pengurusan masa berasaskan IoT.', output: 'Penerapan teknologi sederhana' },
          { title: 'Karya Konselor Digital direkod di AILO (2025)', desc: 'Profil AILO menyenaraikan Aplikasi Konselor Digital — asas laluan kesejahteraan yang kekal psikoedukasi dengan pagar manusia.', output: 'Entri karya disahkan pada profil AILO' },
          { title: 'Platform Bimbingan TA/PKM ditayangkan', desc: 'Pelajar menghantar draf dan menerima skor selaras, tajuk alternatif dan sumber data yang sah.', output: 'Papan pemuka analisis + storan pelayan' },
          { title: 'Pasukan AgentTeam human-in-the-loop di web', desc: 'Lima ejen A-01…A-05 dengan SOP terdokumen, gerbang kelulusan manusia dan pemberitahuan WhatsApp sebelum penerbitan.', output: 'Saluran kandungan disahkan + SOP pasukan' },
        ],
      },
      {
        theme: 'Pengesahan & Tahun Kemahiran',
        short: 'Pengesahan',
        tagline:
          'Bergerak daripada bukti awal kepada pengesahan pengguna sebenar — selaras fokus WEF Future of Jobs 2027 dan fasa TUJ 2027: Growth & Expansion.',
        milestones: [
          { title: 'Penilaian RAG pengguna sebenar', desc: 'Ujian kebolehkesanan & ketepatan jawapan TanyaKampus dengan soalan kampus sebenar; metrik pengambilan dan groundedness dilaporkan berasingan.', output: 'Laporan penilaian dua lapis + naskhah susulan' },
          { title: 'Perintis SahabatTenang-ID/MY', desc: 'Ujian kandungan psikoedukasi adaptif budaya ID/MY dengan semakan manusia, senarai semak etika/privasi dan batas tegas bukan-diagnosis.', output: 'Perintis terhad + senarai semak etika' },
          { title: 'Ujian UMKM Co-Pilot sedar komputasi', desc: 'Pembantu digital diuji dengan PMKS rakan supaya penggunaan kekal kos rendah.', output: 'Bukti penggunaan sebenar rakan PMKS' },
          { title: 'Cetak biru FR-OBE & Skills Passport', desc: 'Petakan capaian pembelajaran kepada tiga dimensi FR-OBE dan terapkan sebagai rubrik pada platform Bimbingan.', output: 'Cetak biru + rubrik FR-OBE dalam Bimbingan' },
          { title: 'Output bersama IPRG UMT', desc: 'Papan pemuka cuaca–tenaga AI bersama diterbitkan/dipamerkan sebagai bukti kerjasama.', output: 'Artikel/demo bersama rentas negara' },
          { title: 'Ejen AI lebih terukur', desc: 'Log semakan manusia dan audit pautan (A-05) menjadi kad skor kualiti kandungan berkala.', output: 'Kad skor kualiti keluaran web' },
        ],
      },
      {
        theme: 'Skala & Hilirisasi',
        short: 'Skala',
        tagline:
          'Perintis yang terbukti dinaikkan skalanya: perkhidmatan kampus, PMKS dan sekolah — menuju fasa TUJ 2028: National Excellent Achievement.',
        milestones: [
          { title: 'Penanda aras RAG Bahasa Indonesia', desc: 'Set soal-jawab kampus terkurasi; ujian dokumen luput dan suntikan prompt dilaporkan sebagai metrik keselamatan setara ketepatan.', output: 'Penanda aras awam + kertas pendamping' },
          { title: 'TanyaKampus pelbagai perkhidmatan', desc: 'Perluasan daripada maklumat akademik kepada perkhidmatan pelajar; pola RAG diaudit digeneralisasikan kepada LayananCerdas.', output: 'Penempatan dalam unit perkhidmatan kampus' },
          { title: 'Pakej literasi AI PMKS', desc: 'Modul + pembantu sedar komputasi (LayananCerdas) yang boleh digunakan tanpa pasukan teknikal besar.', output: 'Modul penggunaan + rakan PMKS aktif' },
          { title: 'Kurikulum bersepadu AI & peningkatan pensyarah', desc: 'AI menyatu ke dalam pembelajaran (bukan sekadar mata pelajaran AI) disertai peningkatan pensyarah.', output: 'Modul pengajaran + program peningkatan pensyarah' },
          { title: 'Penerbitan bersama UMS–UMT berterusan', desc: 'Kerjasama dua hala Indonesia–Malaysia dalam kesejahteraan dan AI cekap komputasi.', output: 'Naskhah bersama berikutnya' },
          { title: 'Bimbingan untuk satu kohort', desc: 'Analitik agregat kohort (tanpa data peribadi) membantu pensyarah melihat corak keperluan bimbingan.', output: 'Papan pemuka bimbingan kohort' },
        ],
      },
      {
        theme: 'Kepimpinan & Ekosistem',
        short: 'Kepimpinan',
        tagline:
          'Daripada penghasil bukti menjadi rujukan: piawaian, komuniti dan kepimpinan KK Insight.',
        milestones: [
          { title: 'Takrif operasi SAFE AI', desc: 'Satukan prinsip yang berselerak — ketelusan, privasi, kebolehditaudit, human-in-the-loop — menjadi takrif dan panduan penilaian RAG yang boleh diterima pakai unit lain.', output: 'Dokumen SAFE AI + panduan terbuka' },
          { title: 'Kajian impak kesejahteraan awal', desc: 'Penilaian SahabatTenang bersama klinisi (co-design) termasuk penunjuk kebergantungan emosi — psikoedukasi, bukan terapi.', output: 'Bukti impak awal dua negara (ID/MY)' },
          { title: 'Skills Passport mudah alih disahkan', desc: 'Bukti kemahiran graduan yang boleh dibawa merentas kampus & industri (FR-OBE).', output: 'Prototaip rentas program' },
          { title: 'Konsortium penyelidikan KK Insight ID–MY', desc: 'Topik bergilir bersama UMS & UMT dengan cadangan pembiayaan bersama.', output: 'Cadangan konsortium bersama dikemukakan' },
          { title: 'Web sebagai living lab', desc: 'Penerbitan, geran dan projek dikemas kini berkala; A-05 mengaudit kebaharuan angka & pautan.', output: 'Kad skor kebaharuan kandungan' },
        ],
      },
      {
        theme: 'Penyatuan & Impak Berterusan',
        short: 'Penyatuan',
        tagline:
          'Lima tahun dibuktikan, dijana semula dan diserahkan sebagai agenda berikutnya.',
        milestones: [
          { title: 'Sintesis lima tahun & agenda 2031–2035', desc: 'Retrospektif visual 2026–2030 merentas tiga hala tuju penyelidikan: apa terbukti, apa berhenti, dan langkah berikutnya.', output: 'Peta penyelidikan 5 tahun + peta jalan berikutnya' },
          { title: 'Kelestarian produk terpilih', desc: 'Model perkhidmatan berterusan untuk produk yang terbukti digunakan kampus/PMKS/sekolah.', output: 'Unit perkhidmatan terpilih berterusan sendiri' },
          { title: 'Komuniti alumni bimbingan', desc: 'Alumni TA/PKM menjadi rangkaian penyelidikan & industri yang meneruskan budaya penyelidikan KK Insight.', output: 'Komuniti mentee rentas kohort' },
          { title: 'Rangkaian antarabangsa institusi', desc: 'Kerjasama ID–MY–Asia diinstitusikan: penyelidikan, pertukaran pelajar, penerbitan bersama.', output: 'Perkongsian institusi formal' },
          { title: 'Arkib terbuka & bahan literasi AI', desc: 'Dataset anonim, bahan pengajaran dan panduan Ejen AI disimpan terbuka untuk guna semula.', output: 'Repositori awam berterusan' },
        ],
      },
    ],
    alignment: [
      { title: 'Trend & piawaian global', desc: 'WEF: kemahiran AI tumbuh terpantas menuju 2030. UNESCO: GenAI pendidikan mesti berpusat insan & inklusif. NIST AI RMF: Govern–Map–Measure–Manage. WHO 2026: kesejahteraan wajib co-design klinisi.' },
      { title: 'RPJMN 2025–2029 & Peta Jalan Penyelidikan 2026–2045', desc: 'PN2 kemandirian melalui ekonomi digital · PN3 pekerjaan berkualiti & keusahawanan · PN4 SDM, sains-teknologi, pendidikan, kesihatan. Perkhidmatan awam digital mesti pantas–tepat–mampu bayar serta telus–inklusif–cekak; Stranas KA mengutamakan reformasi birokrasi, kesihatan dan pendidikan-penyelidikan (PMKS: sokongan). Fasa 1 Peta Jalan Penyelidikan 2026–2045 (2026–2029) sedang dalam rundingan awam.' },
      { title: 'Renstra Telkom University 2024–2028 — National Excellence berasaskan SAFE AI', desc: 'Visi 2028: Universiti Keusahawanan Cemerlang Nasional berasaskan SAFE AI yang menyumbang kepada SDG. Pencapaian: 2026 inovasi cemerlang → 2027 perkongsian cemerlang → 2028 cemerlang nasional.' },
      { title: 'Direktorat Kampus Jakarta — rumah KK Insight', desc: 'Renstra TUJ 2024–2028 (Rolling Out 2025, disahkan 17 Jun 2026): visi National Excellent Entrepreneurial berasaskan SAFE AI dalam ekosistem bandar menuju 2028; peta jalan TUJ 2026 Foundation & Acceleration → 2027 Growth & Expansion → 2028 National Excellent Achievement, berfokus Creative Industries, Digital Economy, Entrepreneurship. Achmad tersenarai dalam pasukan penyusun sebagai Pengerusi Kumpulan Kepakaran.' },
      { title: 'Peta Jalan Penyelidikan & Khidmat Masyarakat KK Insight 2026–2030', desc: 'Visi: inovasi digital yang pintar, selamat dan berpusat pada manusia. Peta jalan KK berlandaskan SAFE AI (Sustainable · Accountable · Fair · Explainable) & keutamaan penyelidikan nasional; khidmat masyarakat berfokus SDG dan pemberdayaan masyarakat digital.' },
      { title: 'Peribadi — Achmad Udin Zailani, Pengerusi KK Insight', desc: 'Peta jalan peribadi ini ialah turunan terukur daripada lapis di atasnya: tiga hala tuju penyelidikan, projek TanyaKampus–SahabatTenang–UMKM Co-Pilot, platform Bimbingan dan pasukan Ejen AI human-in-the-loop.' },
    ],
    sdg: [
      { contribution: 'Sumbangan tempatan terukur (penunjuk global 3.4.1/3.4.2 kekal peringkat negara): perubahan skor kesejahteraan pra–pasca & rujukan selamat SahabatTenang, co-design klinisi — bukan diagnosis.', targetLabels: ['Kesihatan mental & kesejahteraan dipromosikan'] },
      { contribution: 'FR-OBE, rubrik Bimbingan dan literasi AI pelajar–pensyarah–PMKS.', targetLabels: ['Akses setara kepada pendidikan tersier berkualiti', 'Kemahiran relevan untuk pekerjaan & keusahawanan (termasuk TIK)', 'Kemahiran pembangunan mampan merentas kurikulum'] },
      { contribution: 'Proksi tempatan 8.3: PMKS rakan yang aktif menggunakan alat AI dan kekal ≥3 bulan (penunjuk global 8.3.1 ialah bahagian pekerjaan informal).', targetLabels: ['Formaliti & pertumbuhan PMKS melalui keusahawanan'] },
      { contribution: 'RAG diaudit, SmartBell IoT dan Stesen Cuaca Pintar (IPRG UMT) sebagai sumbangan ekosistem inovasi — bukan dakwaan mengubah perbelanjaan R&D negara (9.5.1).', targetLabels: ['Penyelidikan saintifik & inovasi dipertingkatkan (sumbangan ekosistem)'] },
      { contribution: 'Jangkar paling bersih untuk RAG perkhidmatan: kepuasan pengguna pasca-perkhidmatan (16.6.2 tempatan), jawapan berpetikan dan perkhidmatan pantas–tepat–mampu bayar.', targetLabels: ['Institusi berkesan, akauntabel & telus'] },
      { contribution: 'Proksi tempatan 17.16: perkongsian aktif UMS/UMT/KK Insight/industri dengan hasil bersama siap (MoU tanpa hasil tidak dikira).', targetLabels: ['Perkongsian pelbagai pihak berkesan', 'Perkongsian awam–swasta memacu inovasi'] },
    ],
    kpis: [
      { indicator: 'Kebolehkesanan jawapan RAG', measure: '% jawapan betul berpetikan pada suite ujian terkunci berversi (pengambilan & groundedness berasingan, n & rubrik direkod) — sasaran peta jalan peribadi 2026: ketepatan ≥85%', evidence: 'Laporan penilaian bertarikh + versi dataset/model (2027 dst.)' },
      { indicator: 'Output penyelidikan disahkan', measure: 'Bilangan artikel/prosiding terindeks', evidence: 'DOI · SINTA · Scopus · Google Scholar' },
      { indicator: 'Rakan aktif menggunakan produk', measure: 'Rakan (unit perkhidmatan/PMKS/sekolah) aktif ≥ ambang guna & kekal ≥3 bulan — sasaran peribadi: 1,000 pengguna (2026), 20 rakan (2027), 2,000 pengguna SahabatTenang (2028); SahabatTenang: % selesai modul + kes berisiko dirujuk (log anonim)', evidence: 'Log platform + pengesahan rakan · SINTA khidmat masyarakat' },
      { indicator: 'Teknologi dipasang & beroperasi', measure: 'Bilangan pemasangan (IoT, papan pemuka, pembantu) beroperasi disahkan — sasaran peribadi: TRL 7 pada fasa hilirisasi (2029)', evidence: 'Dokumentasi penerapan · laporan khidmat masyarakat · SINTA' },
      { indicator: 'Pelajar diservis menepati masa', measure: 'Bilangan pelajar menyelesaikan pencapaian bimbingan mengikut jadual (menepati masa = kalendar akademik) + median skor selaras kohort (agregat)', evidence: 'Log platform Bimbingan (agregat, tanpa data peribadi)' },
      { indicator: 'Kemahiran TIK peserta meningkat', measure: '% peserta mencapai kriteria kemahiran TIK/AI pada ujian pra–pasca, diasingkan ikut jantina/disabiliti/wilayah (selaras 4.4.1 & 4.5.1 tempatan)', evidence: 'Keputusan penilaian modul literasi AI' },
      { indicator: 'Perkongsian aktif dengan hasil siap', measure: 'Bilangan perkongsian dengan hasil bersama siap dalam tahun berjalan (MoU tanpa hasil tidak dikira)', evidence: 'Penerbitan/produk/perkhidmatan bersama · berita rasmi institusi' },
      { indicator: 'Pembiayaan kolaborasi luar terurus', measure: 'Nilai (RM/Rp setahun) & bilangan geran/kerjasama luar dibiayai untuk penyelidikan–khidmat bersama', evidence: 'Kontrak geran/berita serahan · SINTA' },
      { indicator: 'Dakwaan tapak disahkan', measure: '% pautan & angka utama tapak lulus audit A-05 (selesai + konsisten)', evidence: 'Log audit Pasukan Ejen · semakan berkala' },
      { indicator: 'Kepuasan pengguna pasca-perkhidmatan', measure: '% pengguna puas + skor kepuasan Bimbingan/perkhidmatan kampus, wajib laporkan n & kadar respons (proksi tempatan 16.6.2)', evidence: 'Tinjauan pasca-perkhidmatan berkala' },
    ],
    guardrails: [
      { title: 'Bukti sebelum dakwaan', desc: 'Status pencapaian hanya naik dengan output disahkan (DOI, SINTA, berita rasmi atau data ujian).' },
      { title: 'Etika & privasi kesejahteraan', desc: 'SahabatTenang kekal psikoedukasi — bukan diagnosis/terapi; data sensitif tidak keluar daripada persetujuan nyata.' },
      { title: 'Manusia tetap menentukan', desc: 'Ejen AI menyediakan analisis; kelulusan Achmad Udin Zailani kekal gerbang sebelum penerbitan (A-01…A-05).' },
      { title: 'Semakan tahunan', desc: 'Peta jalan disemak setiap akhir tahun: pencapaian yang meleset diganti/digeser secara terbuka, bukan dipadam senyap.' },
    ],
  },
};
