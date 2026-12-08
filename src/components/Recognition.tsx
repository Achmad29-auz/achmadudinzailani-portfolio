import { Award, Handshake, FlaskConical, HeartHandshake, Presentation, ExternalLink } from 'lucide-react';
import { LINKS } from '@/data/content';

type Item = {
  title: string;
  meta: string;
  note: string;
  href: string;
  source: string;
};

type Group = {
  icon: typeof Award;
  label: string;
  accent: string;
  items: Item[];
};

const GROUPS: Group[] = [
  {
    icon: Award,
    label: 'Penghargaan',
    accent: 'bg-amber-50 text-amber-700 border-amber-200',
    items: [
      {
        title: 'Juara I Kategori Prototype — INNOFEST (Innovation Award)',
        meta: '2025 · Yayasan Pendidikan Telkom (YPT), Telkom University Purwokerto',
        note: 'Karya SINTA-AI (Sistem Intelejen Talenta Adaptif) bersama Haddad Alwi Yafie, CoE AILO Jakarta Chapter.',
        href: 'https://ailo.telkomuniversity.ac.id/news/sinta-ai-raih-juara-iinnofest-prestasi-peneliti-coeailojakarta-chapter-dalam-inovasi-ai-pendidikan',
        source: 'Berita AILO Tel-U',
      },
    ],
  },
  {
    icon: FlaskConical,
    label: 'Hibah & Penelitian',
    accent: 'bg-brand/10 text-brand border-brand/20',
    items: [
      {
        title: 'Penelitian Strategis (Invitasi) Tematik Artificial Intelligence (AI) 2025 — Ketua',
        meta: '2025 · Internal Telkom University · Rp 30.000.000 · Approved',
        note: '“Pengembangan Sistem AI Adaptif untuk Optimasi Logistik Rantai Pasok Berbasis Reinforcement Learning…” (Leader: Achmad Udin Zailani).',
        href: LINKS.sintaResearch,
        source: 'SINTA — Researches',
      },
      {
        title: 'International Partnership Research Grant (IPRG) 2026 — Kolaborator Antarbangsa',
        meta: '2026 · Universiti Malaysia Terengganu (UMT) × Telkom University · DP-UMT · RM40.000 (gabungan)',
        note: '“The Development of Smart Weather Station for Real-Time Renewable Energy Resource Assessment with AI-Enhanced Cloud-Based Data Analytics Dashboard.” Kolaborator internasional (Tel-U) bersama PI Prof. Madya Gs. Ts. Dr. Aliashim bin Albani (UMT).',
        href: 'https://ailo.telkomuniversity.ac.id/news/dosentelkom-universityachmad-udin-zailani-jadi-kolaborator-internasional-riset-bersama-universiti-malaysiaterengganu-lolos-hibah-iprg-2026',
        source: 'Berita AILO Tel-U',
      },
      {
        title: 'Penelitian Dosen Pemula (Chatbot Akademik RAG) — Personil Peneliti',
        meta: '2025 · Internal Telkom University · Rp 12.000.000 · Approved',
        note: '“Pengembangan Chatbot Akademik Berbasis Retrieval-Augmented Generation (RAG) dengan Sumber Pengetahuan dari Dokumen PDF Akademik Internal Kampus Telkom University.”',
        href: LINKS.sintaResearch,
        source: 'SINTA — Researches',
      },
    ],
  },
  {
    icon: Handshake,
    label: 'Kerja Sama Luar Negeri',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    items: [
      {
        title: 'Universiti Malaysia Terengganu (UMT) — Mitra Akademik Internasional',
        meta: 'Mitra KK Insight · Telkom University Jakarta',
        note: 'Kolaborasi pendidikan, riset, dan pertukaran lintas program dalam ekosistem KK Insight / Telkom University.',
        href: LINKS.kkKolaborasi,
        source: 'KK Insight — Kolaborasi',
      },
      {
        title: 'Universiti Malaysia Sabah (UMS) — Kolaborasi Riset & Publikasi Bersama',
        meta: '2025 · Co-authored (FKI, UMS)',
        note: 'Publikasi bersama: “Designing a Culturally Adaptive Information Framework for Anxiety Disorders…” (Journal of Applied Data Sciences, 2025).',
        href: LINKS.doiJads,
        source: 'JADS (DOI)',
      },
    ],
  },
  {
    icon: HeartHandshake,
    label: 'Pengabdian Masyarakat (Abdimas)',
    accent: 'bg-sky-50 text-sky-700 border-sky-200',
    items: [
      {
        title: 'Implementasi Sistem SmartBell Berbasis IoT — Ketua',
        meta: '2026 · Teknologi Tepat Guna (Internal) · SDIT Al Fatih Kota Tangerang',
        note: 'Otomatisasi jadwal akademik dan efisiensi manajemen waktu berbasis IoT.',
        href: LINKS.sintaService,
        source: 'SINTA — Community Services',
      },
      {
        title: 'Workshop Pelatihan Game Minecraft untuk Penguatan Kreativitas Siswa — Narasumber',
        meta: '2025 · Narasumber Eksternal',
        note: 'Pelatihan desain digital dan kreativitas siswa melalui media game.',
        href: LINKS.sintaService,
        source: 'SINTA — Community Services',
      },
      {
        title: 'Pelatihan Keterampilan Digital untuk Guru dan Siswa Sekolah Dasar — Ketua',
        meta: '2024 · Hibah Internal PT (PKM) · SD Alsyukro Universal',
        note: 'Peningkatan literasi dan keterampilan digital bagi guru dan siswa.',
        href: LINKS.sintaService,
        source: 'SINTA — Community Services',
      },
    ],
  },
  {
    icon: Presentation,
    label: 'Presentasi & Karya Ilmiah',
    accent: 'bg-violet-50 text-violet-700 border-violet-200',
    items: [
      {
        title: 'SINTA-AI di ICANDIT & FutureTech EXPO 2025',
        meta: '2025 · USTI Pekanbaru · Penyelenggara: INTI International University (Malaysia)',
        note: 'Karya “SINTA-AI (Sistem Intelejen Talenta Adaptif)” dipresentasikan/dipamerkan; tim: Achmad Udin Zailani, Haddad, dkk.',
        href: 'https://inticonferences.newinti.edu.my/conferences-2025/icandit2025',
        source: 'ICANDIT 2025',
      },
      {
        title: 'Makalah ICICyTA 2025 — Facial Expression Classification for Bipolar Disorder Indication',
        meta: '2025 · Telkom University, Yogyakarta',
        note: 'Rahma Wafii Azahra, Achmad Udin Zailani, Deny Haryadi — dipresentasikan pada International Conference on Intelligent Cybernetics Technology & Applications.',
        href: 'https://repository.usd.ac.id/57599/1/13795_2.%2B2026_P.2359_Publikasi_ICICyTA_ST-Home%2BPage-Committee-Table%2BList-Paper.pdf',
        source: 'Daftar Makalah ICICyTA 2025',
      },
      {
        title: 'Makalah ICSINTESA 2025 — Hypertension Risk Detection Using DNN & Random Forest',
        meta: '2025 · Yogyakarta · IEEE (ISBN 979-8-3315-5700-3)',
        note: 'Mayla Safana Nabila, Achmad Udin Zailani, Nurul Ilmi — dipresentasikan pada ICSINTESA 2025.',
        href: 'https://www.proceedings.com/content/084/084722webtoc.pdf',
        source: 'Prosiding ICSINTESA 2025',
      },
    ],
  },
];

export default function Recognition() {
  return (
    <section id="pengakuan" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          PENGAKUAN, HIBAH & KERJA SAMA
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Penghargaan, pendanaan, dan jejaring yang mendukung dampak
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">
          Rekam jejak terverifikasi dari sumber publik: penghargaan inovasi, hibah
          penelitian/abdimas, kerja sama luar negeri, dan presentasi ilmiah.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {GROUPS.map(({ icon: Icon, label, accent, items }) => (
            <article
              key={label}
              className={`flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ${
                label === 'Presentasi & Karya Ilmiah' ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl border ${accent}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="text-base font-bold text-navy">{label}</h3>
              </div>

              <ul className={`mt-5 gap-4 ${label === 'Presentasi & Karya Ilmiah' ? 'grid sm:grid-cols-2 lg:grid-cols-3' : 'space-y-4'}`}>
                {items.map((it) => (
                  <li key={it.title} className="border-l-2 border-gray-100 pl-4">
                    <p className="text-sm font-semibold leading-snug text-navy">
                      {it.title}
                    </p>
                    <p className="mt-1 text-xs font-medium text-navy-muted">{it.meta}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-muted/90">{it.note}</p>
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-600"
                    >
                      {it.source}
                      <ExternalLink className="h-3 w-3" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-navy-muted">
          Sumber: SINTA (Kemdiktisaintek), AILO Center of Excellence Telkom University, KK Insight Tel-U Jakarta, dan jurnal terindeks. Tautan mengarah ke halaman sumber resmi.
        </p>
      </div>
    </section>
  );
}
