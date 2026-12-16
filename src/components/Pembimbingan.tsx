import { useEffect, useState } from 'react';
import {
  Sparkles,
  Lightbulb,
  CheckCircle2,
  Copy,
  Send,
  ExternalLink,
  Loader2,
  GraduationCap,
  Rocket,
  ShieldCheck,
  RefreshCw,
  FileText,
  Hourglass,
  XCircle,
  Upload,
  BookOpen,
} from 'lucide-react';
import { analyze, type Analysis, type Jenis } from '@/lib/engine';
import {
  saveSubmission,
  listSubmissions,
  setSubmissionStatus,
  submissionStatus,
  getSubmissionStatusById,
  fetchSubmissionDraft,
  updateSubmissionDraft,
  saveLecturerDraft,
  notifyTitleChosen,
  lecturerSignIn,
  lecturerSignOut,
  lecturerSessionEmail,
  onLecturerAuthChange,
  buildShareText,
  type StoredSubmission,
  type SubmissionStatus,
  type SubmissionDraft,
} from '@/lib/storage';
import { llmEnabled, proposeTitles } from '@/lib/llm';
import {
  buildScopusPrompt,
  parseScopusCsv,
  formatRef,
  citeLabel,
  type ScopusRef,
} from '@/lib/scopus';
import { useLang } from '@/i18n/LanguageContext';

const fieldCls =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-navy-muted';

const SCOPUS_AI_URL = 'https://www.scopus.com/pages/home#scopus-ai';

const TPL: Record<
  string,
  { latar: (ide: string) => string; rumusan: (t: string) => string; tujuan: (t: string) => string; metode: string }
> = {
  id: {
    latar: (ide) =>
      `${ide} Kondisi ini menuntut solusi yang terukur dan dapat dievaluasi bersama calon pengguna.`,
    rumusan: (t) => `Bagaimana merancang dan mengevaluasi "${t}" secara sistematis dan terukur?`,
    tujuan: (t) =>
      `Menghasilkan rancangan dan evaluasi "${t}" yang menjawab masalah pada ide proposal, dengan luaran terukur dan dapat direplikasi.`,
    metode:
      '1) Pemetaan literatur dengan Scopus AI dan sumber terverifikasi; 2) perumusan kebutuhan dan perancangan; 3) implementasi prototipe bertahap; 4) evaluasi bersama calon pengguna; 5) penyusunan laporan dan artefak pendukung.',
  },
  en: {
    latar: (ide) =>
      `${ide} This situation calls for a measurable, evaluable solution developed with its intended users.`,
    rumusan: (t) => `How can "${t}" be designed and evaluated systematically and measurably?`,
    tujuan: (t) =>
      `Produce the design and evaluation of "${t}" addressing the problem in the proposal idea, with measurable, replicable outcomes.`,
    metode:
      '1) Literature mapping with Scopus AI and verified sources; 2) requirements and design; 3) staged prototype implementation; 4) evaluation with intended users; 5) report and supporting artefacts.',
  },
  ms: {
    latar: (ide) =>
      `${ide} Keadaan ini menuntut penyelesaian yang boleh diukur dan dinilai bersama calon pengguna.`,
    rumusan: (t) => `Bagaimanakah "${t}" boleh direka dan dinilai secara sistematik dan boleh diukur?`,
    tujuan: (t) =>
      `Menghasilkan reka bentuk dan penilaian "${t}" yang menjawab masalah dalam idea cadangan, dengan hasil yang boleh diukur dan direplikasi.`,
    metode:
      '1) Pemetaan literatur dengan Scopus AI dan sumber yang disahkan; 2) perumusan keperluan dan reka bentuk; 3) pelaksanaan prototaip berperingkat; 4) penilaian bersama calon pengguna; 5) penyediaan laporan dan artifak sokongan.',
  },
};

interface DraftSection {
  key: string;
  label: string;
  text: string;
}

/** Jenis PKM mengikuti Panduan PKM 2026 Kemendiktisaintek (Simbelmawa). */
const PKM_TYPES = [
  { code: 'PKM-RE', name: 'Riset Eksakta' },
  { code: 'PKM-RSH', name: 'Riset Sosial Humaniora' },
  { code: 'PKM-PM', name: 'Pengabdian kepada Masyarakat' },
  { code: 'PKM-PI', name: 'Penerapan IPTEK' },
  { code: 'PKM-K', name: 'Kewirausahaan' },
  { code: 'PKM-KC', name: 'Karsa Cipta' },
  { code: 'PKM-KI', name: 'Karya Inovatif' },
  { code: 'PKM-VGK', name: 'Video Gagasan Konstruktif' },
  { code: 'PKM-AI', name: 'Artikel Ilmiah' },
  { code: 'PKM-GFT', name: 'Gagasan Futuristik Tertulis' },
] as const;

type PkmCode = (typeof PKM_TYPES)[number]['code'];

const SECTION_LABELS: Record<string, Record<string, string>> = {
  latar: { id: 'Latar Belakang', en: 'Background', ms: 'Latar Belakang' },
  rumusan: { id: 'Rumusan Masalah', en: 'Problem Formulation', ms: 'Rumusan Masalah' },
  tujuan: { id: 'Tujuan', en: 'Objectives', ms: 'Objektif' },
  manfaat: { id: 'Manfaat & Luaran', en: 'Benefits & Outputs', ms: 'Manfaat & Hasil' },
  metode: { id: 'Metode Penelitian', en: 'Research Method', ms: 'Kaedah Penyelidikan' },
  metodeUmum: { id: 'Metode Pelaksanaan', en: 'Implementation Method', ms: 'Kaedah Pelaksanaan' },
  analisisMitra: { id: 'Analisis Situasi Mitra', en: 'Partner Situation Analysis', ms: 'Analisis Situasi Rakan' },
  program: { id: 'Program yang Ditawarkan', en: 'Proposed Program', ms: 'Program yang Ditawarkan' },
  keberlanjutan: { id: 'Keberlanjutan Program', en: 'Program Sustainability', ms: 'Kemampanan Program' },
  kebutuhan: { id: 'Kebutuhan Penerapan', en: 'Application Need', ms: 'Keperluan Penerapan' },
  solusi: { id: 'Solusi yang Ditawarkan', en: 'Proposed Solution', ms: 'Penyelesaian yang Ditawarkan' },
  evaluasi: { id: 'Evaluasi Dampak', en: 'Impact Evaluation', ms: 'Penilaian Impak' },
  ideUsaha: { id: 'Ide & Peluang Usaha', en: 'Business Idea & Opportunity', ms: 'Idea & Peluang Perniagaan' },
  pasar: { id: 'Target Pasar', en: 'Target Market', ms: 'Pasaran Sasaran' },
  pemasaran: { id: 'Strategi Pemasaran', en: 'Marketing Strategy', ms: 'Strategi Pemasaran' },
  manajemen: { id: 'Manajemen & Produksi', en: 'Management & Production', ms: 'Pengurusan & Pengeluaran' },
  ekonomi: { id: 'Analisis Ekonomi', en: 'Economic Analysis', ms: 'Analisis Ekonomi' },
  ideKarya: { id: 'Ide Karsa Cipta / Karya', en: 'Creation Idea', ms: 'Idea Ciptaan' },
  pengguna: { id: 'Kebutuhan Pengguna', en: 'User Needs', ms: 'Keperluan Pengguna' },
  perancangan: { id: 'Perancangan', en: 'Design', ms: 'Reka Bentuk' },
  ujicoba: { id: 'Uji Coba & Evaluasi', en: 'Testing & Evaluation', ms: 'Ujian & Penilaian' },
  kebaruan: { id: 'Kebaruan (Novelty)', en: 'Novelty', ms: 'Kebaruan' },
  gagasan: { id: 'Gagasan Konstruktif / Futuristik', en: 'Constructive / Futuristic Idea', ms: 'Idea Konstruktif / Futuristik' },
  urgensi: { id: 'Urgensi & Dampak', en: 'Urgency & Impact', ms: 'Kepentingan & Impak' },
  skenario: { id: 'Skenario & Strategi Penyampaian', en: 'Scenario & Delivery Strategy', ms: 'Senario & Strategi Penyampaian' },
  mewujudkan: { id: 'Strategi Mewujudkan', en: 'Realisation Strategy', ms: 'Strategi Merealisasikan' },
  literatur: { id: 'Latar & Celah Literatur', en: 'Background & Literature Gap', ms: 'Latar & Jurang Literatur' },
  kontribusi: { id: 'Kontribusi Artikel', en: 'Article Contribution', ms: 'Sumbangan Artikel' },
  luaran: { id: 'Luaran yang Diharapkan', en: 'Expected Outputs', ms: 'Hasil yang Diharapkan' },
};

function buildSections(
  jenis: Jenis,
  pkm: PkmCode,
  locale: string,
  title: string,
  ide: string,
): DraftSection[] {
  const tpl = TPL[locale] ?? TPL.id;
  const L = (k: string) => SECTION_LABELS[k]?.[locale] ?? SECTION_LABELS[k]?.id ?? k;
  const latar = tpl.latar(ide.trim());
  const rumusan = tpl.rumusan(title);
  const tujuan = tpl.tujuan(title);
  const metode = tpl.metode;
  if (jenis === 'ta') {
    return [
      { key: 'latar', label: L('latar'), text: latar },
      { key: 'rumusan', label: L('rumusan'), text: rumusan },
      { key: 'tujuan', label: L('tujuan'), text: tujuan },
      { key: 'manfaat', label: L('manfaat'), text: `Luaran utama berupa dokumen/laporan Tugas Akhir yang lengkap, artefak pendukung (proposal final, naskah, data/codebook bila relevan), dan rencana publikasi/hilirisasi lanjutan.` },
      { key: 'metode', label: L('metode'), text: metode },
      { key: 'luaran', label: L('luaran'), text: 'Dokumen proposal TA final, jadwal pelaksanaan, pembagian peran tim/pembimbing, serta indikator keberhasilan yang terukur.' },
    ];
  }
  const S = (key: string, text: string): DraftSection => ({ key, label: L(key), text });
  switch (pkm) {
    case 'PKM-K':
      return [
        S('latar', latar),
        S('ideUsaha', `Jelaskan ide usaha pada "${title}": produk/jasa, masalah pasar yang dijawab, dan keunggulan dibanding alternatif yang ada.`),
        S('pasar', 'Definisikan segmen pasar sasaran, kebutuhan yang belum terpenuhi, ukuran pasar awal, dan cara menjangkau pembeli pertama.'),
        S('pemasaran', 'Uraikan strategi pemasaran: positioning, kanal penjualan, penetapan harga awal, dan target penjualan 3 bulan pertama.'),
        S('manajemen', 'Jelaskan struktur tim, proses produksi/layanan, kebutuhan modal awal, dan pembagian peran.'),
        S('ekonomi', 'Sajikan analisis ekonomi sederhana: biaya awal, harga pokok, titik impas (BEP), dan proyeksi arus kas awal.'),
      ];
    case 'PKM-PM':
      return [
        S('analisisMitra', latar),
        S('program', `Program pengabdian yang ditawarkan untuk menjawab masalah pada "${title}": bentuk kegiatan, sasaran penerima manfaat, dan keluaran langsung.`),
        S('metodeUmum', 'Tahapan pelaksanaan bersama mitra: sosialisasi, pelatihan/pendampingan, praktik terbimbing, monitoring, dan evaluasi kepuasan/kebermanfaatan.'),
        S('keberlanjutan', 'Rencana keberlanjutan setelah program selesai: pemilik lokal, jadwal perawatan, dan mekanisme replikasi ke kelompok lain.'),
        S('luaran', 'Laporan pengabdian, media/modul pendamping, dokumentasi kegiatan, dan bukti manfaat yang terukur bagi mitra.'),
      ];
    case 'PKM-PI':
      return [
        S('kebutuhan', latar),
        S('solusi', `Solusi IPTEK yang diterapkan melalui "${title}": teknologi/produk, cara kerja, dan kesesuaiannya dengan kebutuhan mitra.`),
        S('metodeUmum', 'Langkah penerapan: instalasi/adaptasi, pelatihan pengguna, pendampingan penggunaan, serta pencatatan kendala dan perbaikan.'),
        S('evaluasi', 'Indikator keberhasilan penerapan dan cara mengukurnya sebelum–sesudah intervensi.'),
        S('luaran', 'Perangkat/luaran IPTEK yang terpasang dan berfungsi di lokasi mitra beserta laporan penerapannya.'),
      ];
    case 'PKM-KC':
      return [
        S('ideKarya', `Ide karsa cipta "${title}": karya/alat apa yang dibuat dan masalah pengguna yang dijawabnya.`),
        S('pengguna', 'Profil pengguna sasaran dan kebutuhan spesifik yang menjadi dasar perancangan.'),
        S('perancangan', 'Konsep rancangan, komponen utama, bahan/alat, dan langkah pembuatan prototipe.'),
        S('ujicoba', 'Rencana uji coba: skenario pengujian, pengguna uji, kriteria keberhasilan, dan perbaikan berdasarkan hasil uji.'),
        S('luaran', 'Prototipe karya cipta yang berfungsi, dokumentasi pembuatan, dan bukti uji coba.'),
      ];
    case 'PKM-KI':
      return [
        S('ideKarya', `Ide karya inovatif "${title}": wujud karya dan diferensiasi dari produk yang sudah ada.`),
        S('kebaruan', 'Jelaskan aspek kebaruan: fungsi baru, kombinasi baru, atau cara pakai baru — dan cara membuktikannya.'),
        S('perancangan', 'Rancangan karya, komponen utama, dan tahapan pembuatan sampai menjadi produk uji.'),
        S('ujicoba', 'Pengujian bersama pengguna/ahli: skenario, kriteria, dan iterasi perbaikan.'),
        S('luaran', 'Karya inovatif yang teruji, dokumentasi proses, dan rencana pengembangan lanjutan.'),
      ];
    case 'PKM-VGK':
      return [
        S('gagasan', `Gagasan konstruktif pada "${title}": pesan utama video dan nilai yang ingin disampaikan.`),
        S('urgensi', 'Urgensi isu yang diangkat, kelompok sasaran penonton, dan dampak yang diharapkan.'),
        S('skenario', 'Skenario video: alur cerita/shotlist, durasi, gaya visual, dan strategi penyampaian agar mudah dipahami.'),
        S('evaluasi', 'Cara mengetahui video berhasil: indikator pemahaman penonton, uji tampil terbatas, dan revisi.'),
        S('luaran', 'Video gagasan konstruktif yang siap tayang beserta sinopsis dan rencana distribusinya.'),
      ];
    case 'PKM-AI':
      return [
        S('literatur', latar),
        S('rumusan', rumusan),
        S('metode', 'Pendekatan penulisan artikel ilmiah: strategi pencarian literatur (termasuk Scopus AI), kriteria seleksi sumber, dan struktur argumen artikel.'),
        S('kontribusi', 'Kontribusi yang diharapkan: sintesis baru, kerangka gagasan, atau rekomendasi kebijakan/praktik dari artikel ini.'),
        S('luaran', 'Draf artikel ilmiah yang lengkap (judul, abstrak, isi, daftar pustaka terverifikasi) siap disubmit ke jurnal/konferensi.'),
      ];
    case 'PKM-GFT':
      return [
        S('gagasan', `Gagasan futuristik tertulis "${title}": gambaran masa depan yang diusulkan dan horizon waktunya.`),
        S('urgensi', 'Landasan urgensi: tren, masalah masa kini, dan mengapa gagasan ini perlu ditulis sekarang.'),
        S('mewujudkan', 'Strategi bertahap mewujudkan gagasan: langkah awal, aktor kunci, hambatan yang diantisipasi, dan mitigasinya.'),
        S('evaluasi', 'Dampak jangka panjang yang diharapkan bagi masyarakat, institusi, atau industri bila gagasan ini terwujud.'),
        S('luaran', 'Naskah gagasan futuristik tertulis yang utuh, argumentatif, dan berbasis literatur yang terverifikasi.'),
      ];
    case 'PKM-RSH':
      return [
        S('latar', latar),
        S('rumusan', rumusan),
        S('tujuan', tujuan),
        S('metode', 'Pendekatan sosial-humaniora yang dipilih (survei, wawancara, studi kasus, etnografi, analisis teks, dll.), populasi/sampel, instrumen, dan etika penelitian.'),
        S('luaran', 'Temuan dan rekomendasi berbasis data lapangan/dokumen, disertai artefak analisis dan rencana publikasi.'),
      ];
    default: // PKM-RE — Riset Eksakta
      return [
        S('latar', latar),
        S('rumusan', rumusan),
        S('tujuan', tujuan),
        S('metode', 'Pendekatan riset eksakta: variabel dan hipotesis kerja, desain eksperimen/prototipe, instrumen pengukuran, serta analisis data dan uji keberhasilannya.'),
        S('luaran', 'Bukti hasil riset (data, prototipe, atau model teruji), dokumentasi metode yang dapat direplikasi, dan rencana publikasi.'),
      ];
  }
}

const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const firstSentence = (s: string) => {
  const m = s.trim().match(/^[^.!?]+[.!?]?/);
  return (m?.[0] ?? s).trim().slice(0, 90);
};

export default function Pembimbingan() {
  const { t: tr, locale } = useLang();
  const tpl = TPL[locale] ?? TPL.id;
  const [jenis, setJenis] = useState<Jenis>('ta');
  const [pkmType, setPkmType] = useState<PkmCode>('PKM-RE');
  const [ide, setIde] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [titles, setTitles] = useState<string[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [draft, setDraft] = useState<DraftSection[] | null>(null);
  const [llmBusy, setLlmBusy] = useState(false);
  const [llmStatus, setLlmStatus] = useState<'idle' | 'busy' | 'ai' | 'local'>('idle');
  const [declText, setDeclText] = useState('');
  const [declOwn, setDeclOwn] = useState(false);
  const [scopusPrompt, setScopusPrompt] = useState('');
  const [scopusText, setScopusText] = useState('');
  const [refs, setRefs] = useState<ScopusRef[]>([]);
  const [refsMsg, setRefsMsg] = useState<string | null>(null);
  const [lecturerEmail, setLecturerEmail] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [trackId, setTrackId] = useState('');
  const [trackBusy, setTrackBusy] = useState(false);
  const [trackDraft, setTrackDraft] = useState<SubmissionDraft | null>(null);
  const [trackMsg, setTrackMsg] = useState<string | null>(null);
  const [lecId, setLecId] = useState<string | null>(null);
  const [lecMasalah, setLecMasalah] = useState('');
  const [lecTujuan, setLecTujuan] = useState('');
  const [lecMetode, setLecMetode] = useState('');
  const [lecScopusText, setLecScopusText] = useState('');
  const [lecRefs, setLecRefs] = useState<ScopusRef[]>([]);
  const [lecMsg, setLecMsg] = useState<string | null>(null);
  const [lecBusy, setLecBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    try {
      const savedId = localStorage.getItem('pembimbingan.myId');
      if (savedId) {
        setTrackId(savedId);
        setSubmittedId(savedId);
      }
    } catch {
      /* abaikan */
    }
    void lecturerSessionEmail().then((em) => {
      if (alive) setLecturerEmail(em);
    });
    const unsub = onLecturerAuthChange((em) => setLecturerEmail(em));
    return () => {
      alive = false;
      unsub();
    };
  }, []);
  const [copied, setCopied] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [queue, setQueue] = useState<StoredSubmission[]>([]);
  const [queueLoaded, setQueueLoaded] = useState(false);
  const [decidingId, setDecidingId] = useState<string | null>(null);

  const syntheticDraft = () => ({
    jenis,
    judul: firstSentence(ide),
    masalah: ide.trim(),
    tujuan: tpl.tujuan(firstSentence(ide)),
    metode: tpl.metode,
    sumberData: [] as string[],
  });

  const refineTitles = async (a: Analysis) => {
    if (!llmEnabled) {
      setLlmStatus('local');
      return;
    }
    setLlmBusy(true);
    setLlmStatus('busy');
    const res = await proposeTitles({
      jenis,
      pkmType: jenis === 'pkm' ? pkmType : undefined,
      ide: ide.trim(),
      judul: firstSentence(ide),
      masalah: ide.trim(),
      tujuan: tpl.tujuan(firstSentence(ide)),
      metode: tpl.metode,
      area: a.areas[0]?.short ?? '',
    });
    if (res?.titles?.length) {
      setTitles(res.titles.slice(0, 3));
      setChosen(null);
      setLlmStatus('ai');
    } else {
      setLlmStatus('local');
    }
    setLlmBusy(false);
  };

  const generateTitles = () => {
    if (wordCount(ide) < 12) {
      setError(tr.pm.flowIdeaTooShort);
      return;
    }
    setError(null);
    setBusy(true);
    window.setTimeout(() => {
      const a = analyze(syntheticDraft());
      setAnalysis(a);
      setTitles(a.titles.map((x) => x.title).slice(0, 3));
      setChosen(null);
      setDraft(null);
      setSubmittedId(null);
      setSubmitMsg(null);
      setLlmStatus('idle');
      setScopusPrompt('');
      setScopusText('');
      setRefs([]);
      setRefsMsg(null);
      setBusy(false);
      void refineTitles(a);
      document.getElementById('pm-titles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 450);
  };

  const runLlm = () => {
    if (analysis) void refineTitles(analysis);
  };

  const chooseTitle = (i: number) => {
    setChosen(i);
    const t = titles[i];
    const sections = buildSections(jenis, pkmType, locale, t, ide);
    setDraft(sections);
    setScopusPrompt(
      buildScopusPrompt({
        title: t,
        ide,
        jenisLabel:
          jenis === 'pkm'
            ? `${pkmType} — ${PKM_TYPES.find((x) => x.code === pkmType)?.name ?? ''}`
            : tr.pm.ta,
        locale,
      }),
    );
    setScopusText('');
    setRefs([]);
    setRefsMsg(null);
    // Judul disepakati -> simpan draf ke server + notifikasi WA ke pembimbing.
    if (analysis) {
      const secText = (k: string) => sections.find((s) => s.key === k)?.text ?? '';
      void (async () => {
        const fieldsNow = {
          judul: t,
          masalah: [secText('latar'), secText('rumusan')].filter(Boolean).join('\n\n'),
          tujuan: secText('tujuan'),
          metode: sections
            .filter((s) => !['latar', 'rumusan', 'tujuan'].includes(s.key))
            .map((s) => `${s.label}: ${s.text}`)
            .join('\n'),
        };
        if (submittedId) {
          const ok = await updateSubmissionDraft(submittedId, fieldsNow);
          if (ok) {
            setSubmitMsg(tr.pm.flowPending);
            void notifyTitleChosen({ id: submittedId, judul: t, ide: ide.trim().slice(0, 300), jenis });
            return;
          }
        }
        const saved = await saveSubmission({
          jenis,
          nama: '',
          nim: '',
          judul: t,
          masalah: [secText('latar'), secText('rumusan')].filter(Boolean).join('\n\n'),
          tujuan: secText('tujuan'),
          metode: sections
            .filter((s) => !['latar', 'rumusan', 'tujuan'].includes(s.key))
            .map((s) => `${s.label}: ${s.text}`)
            .join('\n'),
          sumber_data: [],
          skor: analysis.overall,
          ringkasan: `MENUNGGU VALIDASI — ${jenis === 'pkm' ? pkmType : 'TA'} — ${analysis.areas[0]?.short ?? ''} — ${ide.trim().slice(0, 140)}`,
          analisis: analysis,
        });
        if (saved.ok) {
          setSubmittedId(saved.id);
          setTrackId(saved.id);
          try {
            localStorage.setItem('pembimbingan.myId', saved.id);
          } catch {
            /* abaikan */
          }
          setSubmitMsg(tr.pm.flowPending);
          void notifyTitleChosen({ id: saved.id, judul: t, ide: ide.trim().slice(0, 300), jenis });
        }
      })();
    }
    document.getElementById('pm-draft')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const pustakaLabel =
    locale === 'en'
      ? 'References (Scopus)'
      : locale === 'ms'
        ? 'Senarai Rujukan (Scopus)'
        : 'Daftar Pustaka (Scopus)';

  const appendToSection = (key: string, addition: string) => {
    setDraft((prev) =>
      prev
        ? prev.map((s) =>
            s.key === key
              ? { ...s, text: s.text.trim() ? `${s.text.trimEnd()}\n\n${addition}` : addition }
              : s,
          )
        : prev,
    );
  };

  const appendRefLines = (lines: string[]) => {
    const clean = lines.map((l) => l.trim()).filter(Boolean);
    if (!clean.length) return;
    setDraft((prev) => {
      if (!prev) return prev;
      const base = prev.some((s) => s.key === 'pustaka')
        ? prev
        : [...prev, { key: 'pustaka', label: pustakaLabel, text: '' }];
      return base.map((s) =>
        s.key === 'pustaka'
          ? { ...s, text: [s.text.trim(), ...clean].filter(Boolean).join('\n') }
          : s,
      );
    });
  };

  const insertScopusText = () => {
    const text = scopusText.trim();
    if (!text || !draft) return;
    const key = draft.some((s) => s.key === 'literatur') ? 'literatur' : 'latar';
    appendToSection(key, text);
    setScopusText('');
  };

  const handleCsvFile = async (file: File | null) => {
    if (!file) return;
    try {
      const parsed = parseScopusCsv(await file.text());
      setRefs(parsed);
      setRefsMsg(parsed.length ? `${parsed.length} ${tr.pm.flowScopusRefsFound}` : tr.pm.flowScopusCsvHint);
    } catch {
      setRefsMsg(tr.pm.flowScopusCsvHint);
    }
  };

  const citeRef = (r: ScopusRef) => {
    const key = draft?.some((s) => s.key === 'literatur') ? 'literatur' : 'latar';
    setDraft((prev) =>
      prev
        ? prev.map((s) =>
            s.key === key ? { ...s, text: `${s.text.trimEnd()} ${citeLabel(r)}` } : s,
          )
        : prev,
    );
  };

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const submitValidation = async () => {
    if (!draft || chosen === null || !analysis) return;
    if (!declText.trim() || !declOwn) {
      setSubmitMsg(tr.pm.flowDeclRequired);
      return;
    }
    setSubmitMsg('saving');
    const secText = (k: string) => draft.find((s) => s.key === k)?.text ?? '';
    const declBlock =
      `\n\nDEKLARASI PENGGUNAAN AI (Juknis AI Tel-U Bab IV.4 — Level 2 ideasi/struktur topik; penulisan Level 2–3 ditulis ulang mahasiswa):\n` +
      `- Tools: ${llmStatus === 'ai' ? 'Panel Pembimbingan — model AI perumusan judul (edge function); mesin lokal sebagai cadangan' : 'Panel Pembimbingan — mesin lokal'}; Scopus AI oleh dosen pembimbing untuk referensi.\n` +
      `- Prompt utama (ide saya): ${ide.trim().slice(0, 300)}\n` +
      `- Hasil AI yang dipakai: rekomendasi judul terpilih "${titles[chosen]}" dan kerangka draf awal.\n` +
      `- Pengembangan mandiri: ${declText.trim()}\n` +
      `- Pernyataan: saya menulis ulang draf dengan bahasa sendiri dan memahami isinya.`;
    const fields = {
      masalah: [secText('latar'), secText('rumusan')].filter(Boolean).join('\n\n'),
      tujuan: secText('tujuan'),
      metode:
        draft
          .filter((s) => !['latar', 'rumusan', 'tujuan'].includes(s.key))
          .map((s) => `${s.label}: ${s.text}`)
          .join('\n') + declBlock,
    };
    if (submittedId) {
      const ok = await updateSubmissionDraft(submittedId, fields);
      setSubmitMsg(ok ? tr.pm.flowPending : `${tr.pm.saveFailed}: update`);
      return;
    }
    const res = await saveSubmission({
      jenis,
      nama: '',
      nim: '',
      judul: titles[chosen],
      ...fields,
      sumber_data: [],
      skor: analysis.overall,
      ringkasan: `MENUNGGU VALIDASI — ${jenis === 'pkm' ? pkmType : 'TA'} — ${analysis.areas[0]?.short ?? ''} — ${ide.trim().slice(0, 140)}`,
      analisis: analysis,
    });
    if (res.ok) {
      setSubmittedId(res.id);
      setTrackId(res.id);
      try {
        localStorage.setItem('pembimbingan.myId', res.id);
      } catch {
        /* abaikan */
      }
      setSubmitMsg(tr.pm.flowPending);
      void notifyTitleChosen({ id: res.id, judul: titles[chosen], ide: ide.trim().slice(0, 300), jenis });
    } else {
      setSubmitMsg(`${tr.pm.saveFailed}: ${res.error}`);
    }
  };

  const openLecEditor = (item: StoredSubmission) => {
    setLecId(item.id);
    setLecMasalah(item.masalah);
    setLecTujuan(item.tujuan);
    setLecMetode(item.metode);
    setLecScopusText('');
    setLecRefs([]);
    setLecMsg(null);
  };

  const saveLec = async (publish: boolean) => {
    if (!lecItem) return;
    setLecBusy(true);
    const ok = await saveLecturerDraft(
      lecItem.id,
      lecItem.ringkasan,
      { masalah: lecMasalah, tujuan: lecTujuan, metode: lecMetode },
      publish,
    );
    setLecBusy(false);
    setLecMsg(ok ? (publish ? tr.pm.flowLecPublished : tr.pm.flowLecSaved) : tr.pm.saveFailed);
    if (ok) void loadQueue();
  };

  const insertLecText = () => {
    const text = lecScopusText.trim();
    if (!text) return;
    setLecMetode((prev) => (prev.trim() ? `${prev.trimEnd()}\n\n${text}` : text));
    setLecScopusText('');
  };

  const handleLecCsv = async (file: File | null) => {
    if (!file) return;
    try {
      setLecRefs(parseScopusCsv(await file.text()));
    } catch {
      setLecRefs([]);
    }
  };

  const checkTrack = async () => {
    const id = trackId.trim();
    if (!id) return;
    setTrackBusy(true);
    setTrackDraft(null);
    setTrackMsg(null);
    const r = await fetchSubmissionDraft(id);
    setTrackBusy(false);
    if (!r) {
      setTrackMsg(tr.pm.flowTrackNotFound);
      return;
    }
    if (r.draft) {
      setTrackDraft(r.draft);
      setTrackMsg(tr.pm.flowDraftReady);
    } else {
      setTrackMsg(
        r.status === 'approved'
          ? tr.pm.flowApproved
          : r.status === 'rejected'
            ? tr.pm.flowRejected
            : tr.pm.flowTrackNotReady,
      );
    }
  };

  const trackContent = (d: SubmissionDraft) =>
    `# ${d.judul}\n\n${tr.pm.flowTrackNote}\n\n## Latar Belakang & Rumusan Masalah\n${d.masalah}\n\n## Tujuan\n${d.tujuan}\n\n## Metode & Bagian Lainnya\n${d.metode}\n`;

  const downloadTrack = () => {
    if (!trackDraft) return;
    const blob = new Blob([trackContent(trackDraft)], { type: 'text/markdown;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `draf-proposal-${trackId.trim().slice(0, 8)}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(href);
  };

  const loadQueue = async () => {
    const items = await listSubmissions();
    setQueue(items);
    setQueueLoaded(true);
    if (submittedId) {
      const mine = items.find((x) => x.id === submittedId);
      if (mine) {
        setSubmitMsg(statusMessage(submissionStatus(mine)));
      } else {
        const st = await getSubmissionStatusById(submittedId);
        if (st) setSubmitMsg(statusMessage(st));
      }
    }
  };

  const statusMessage = (s: SubmissionStatus) =>
    s === 'approved'
      ? tr.pm.flowApproved
      : s === 'rejected'
        ? tr.pm.flowRejected
        : s === 'draft-ready'
          ? tr.pm.flowDraftReady
          : tr.pm.flowPending;

  const decide = async (item: StoredSubmission, status: SubmissionStatus) => {
    setDecidingId(item.id);
    await setSubmissionStatus(item.id, status);
    await loadQueue();
    setDecidingId(null);
  };

  const reset = () => {
    setIde('');
    setAnalysis(null);
    setTitles([]);
    setChosen(null);
    setDraft(null);
    setError(null);
    setSubmittedId(null);
    setSubmitMsg(null);
    setLlmStatus('idle');
    setScopusPrompt('');
    setScopusText('');
    setRefs([]);
    setRefsMsg(null);
    setTrackDraft(null);
    setTrackMsg(null);
    setLecId(null);
    setLecMsg(null);
  };

  const areaShort = analysis?.areas[0]?.short ?? '';
  const lecItem = queue.find((q) => q.id === lecId) ?? null;
  const lecPrompt = lecItem
    ? buildScopusPrompt({
        title: lecItem.judul,
        ide: lecItem.masalah,
        jenisLabel: lecItem.jenis === 'pkm' ? 'PKM' : tr.pm.ta,
        locale,
      })
    : '';
  const draftText = draft && chosen !== null
    ? `${titles[chosen]}\n\n${draft.map((s) => `${s.label}\n${s.text}`).join('\n\n')}`
    : '';
  const stepIcons = [Lightbulb, FileText, Sparkles, ShieldCheck];

  return (
    <section id="pembimbingan" className="defer-render bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">{tr.pm.eyebrow}</p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">{tr.pm.title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">{tr.pm.flowIntro}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tr.pm.flowSteps.map((title, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={title} className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <span className="absolute right-4 top-4 font-mono text-[11px] font-bold text-navy-muted/50">
                  0{i + 1}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-sm font-bold text-navy">{title}</h3>
              </div>
            );
          })}
        </div>

        {/* Langkah 1 — ide saja */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-surface-strong px-6 py-4">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="h-4 w-4 text-brand" aria-hidden />
              <h3 className="text-sm font-bold text-navy">{tr.pm.flowIdeaLabel}</h3>
            </div>
            <div className="flex rounded-full border border-gray-200 bg-white p-1">
              {(
                [
                  { k: 'ta', label: tr.pm.ta, icon: GraduationCap },
                  { k: 'pkm', label: 'PKM', icon: Rocket },
                ] as const
              ).map(({ k, label, icon: Icon }) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setJenis(k)}
                  aria-pressed={jenis === k}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    jenis === k ? 'bg-brand text-white shadow-sm' : 'text-navy-muted hover:text-navy'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          </div>
          {jenis === 'ta' ? (
            <p className="mx-6 mt-5 flex items-start gap-2 rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-[11px] leading-relaxed text-brand-800">
              <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {tr.pm.flowTaTemplateNote}
            </p>
          ) : (
            <div className="mx-6 mt-5">
              <p className={labelCls}>{tr.pm.flowPkmTypeLabel}</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={tr.pm.flowPkmTypeLabel}>
                {PKM_TYPES.map((t) => {
                  const on = pkmType === t.code;
                  return (
                    <button
                      key={t.code}
                      type="button"
                      onClick={() => setPkmType(t.code)}
                      aria-pressed={on}
                      title={t.name}
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                        on
                          ? 'border-brand bg-brand text-white shadow-sm'
                          : 'border-gray-200 bg-white text-navy-muted hover:border-brand/40 hover:text-navy'
                      }`}
                    >
                      {t.code} — {t.name}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-navy-muted">
                {tr.pm.flowPkmSource}{' '}
                <a
                  href="https://simbelmawa.kemdiktisaintek.go.id/portal/unduh/panduan-pkm-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline-offset-4 hover:underline"
                >
                  Panduan PKM 2026
                  <ExternalLink className="ml-0.5 inline h-3 w-3" aria-hidden />
                </a>
              </p>
            </div>
          )}
          <div className="p-6">
            <label className={labelCls} htmlFor="pm-ide">{tr.pm.flowIdeaLabel}</label>
            <textarea
              id="pm-ide"
              rows={4}
              className={`${fieldCls} mt-1.5 resize-y`}
              value={ide}
              onChange={(e) => setIde(e.target.value)}
              placeholder={tr.pm.flowIdeaPh}
            />
            <p className="mt-2 text-[11px] leading-snug text-navy-muted">{tr.pm.flowIdeaHint}</p>
            <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium leading-snug text-red-800" role="note">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {tr.pm.flowDataWarning}
            </p>
            {error && (
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-brand/30 bg-brand/5 px-4 py-3 text-xs font-medium text-navy" role="alert">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                {error}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 bg-surface-strong px-6 py-4">
            <button
              type="button"
              onClick={generateTitles}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
              {busy ? tr.pm.analyzing : tr.pm.flowGenTitles}
            </button>
            <p className="text-[11px] leading-snug text-navy-muted">{tr.pm.analyzeNote}</p>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-brand/25 bg-brand/5 px-5 py-4" role="note">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
          <div>
            <p className="text-sm font-bold text-navy">{tr.pm.flowComplianceTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-navy-muted">{tr.pm.flowComplianceBody}</p>
          </div>
        </div>

        {/* Langkah 2 — rekomendasi judul */}
        {titles.length > 0 && (
          <div id="pm-titles" className="mt-8 scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-navy">
                <Lightbulb className="h-4 w-4 text-ember" aria-hidden />
                {tr.pm.flowChooseTitle}
                {areaShort && <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-bold text-brand">{areaShort}</span>}
              </h3>
              {llmEnabled && (
                <button
                  type="button"
                  onClick={runLlm}
                  disabled={llmBusy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/5 px-3 py-1.5 text-[11px] font-bold text-brand transition hover:bg-brand/10 disabled:opacity-60"
                >
                  {llmBusy ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden /> : <Sparkles className="h-3 w-3" aria-hidden />}
                  {tr.pm.llmRefine}
                </button>
              )}
            </div>
            {llmStatus !== 'idle' && (
              <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-navy-muted" role="status">
                {llmStatus === 'busy' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" aria-hidden />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden />
                )}
                {llmStatus === 'busy'
                  ? tr.pm.flowLlmBusy
                  : llmStatus === 'ai'
                    ? tr.pm.flowLlmAi
                    : tr.pm.flowLlmLocal}
              </p>
            )}
            <div className="mt-4 grid gap-3 md:grid-cols-3" role="radiogroup" aria-label={tr.pm.flowChooseTitle}>
              {titles.slice(0, 3).map((t, i) => {
                const selected = chosen === i;
                return (
                  <button
                    key={`${t}-${i}`}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => chooseTitle(i)}
                    className={`flex flex-col rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                      selected
                        ? 'border-brand bg-brand/5 shadow-sm ring-2 ring-brand/20'
                        : 'border-gray-100 bg-surface hover:border-brand/40'
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-navy-muted">{tr.pm.option} {i + 1}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-700 shadow-sm">
                        {analysis?.titles[i]?.fit ?? analysis?.overall ?? ''} {tr.pm.fitWord}
                      </span>
                    </span>
                    <span className="mt-2.5 flex-1 text-sm font-semibold leading-snug text-navy">{t}</span>
                    {selected && (
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-brand">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {tr.pm.flowDraftTitle}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[11px] italic leading-snug text-navy-muted">{tr.pm.flowScoreNote}</p>
          </div>
        )}

        {/* Langkah 3 — draf awal + Scopus AI */}
        {draft && chosen !== null && (
          <div id="pm-draft" className="mt-8 scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-surface-strong px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-brand" aria-hidden />
                <h3 className="text-sm font-bold text-navy">
                  {tr.pm.flowDraftTitle} — {titles[chosen]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copy(draftText, 'draft')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-navy transition hover:border-brand/40"
                >
                  {copied === 'draft' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                  {copied === 'draft' ? tr.pm.copied : tr.pm.copySummary}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-navy transition hover:border-brand/40"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                  {tr.pm.redo}
                </button>
              </div>
            </div>
            <div className="space-y-5 p-6">
              <p className="flex items-start gap-2 text-[11px] leading-snug text-navy-muted">
                <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
                {tr.pm.flowEditableNote}
              </p>
              {draft.map((sec, idx) => (
                <section key={sec.key}>
                  <label className={labelCls} htmlFor={`pm-sec-${idx}`}>{sec.label}</label>
                  <textarea
                    id={`pm-sec-${idx}`}
                    rows={3}
                    className={`${fieldCls} mt-1.5 resize-y`}
                    value={sec.text}
                    onChange={(e) =>
                      setDraft((prev) =>
                        prev ? prev.map((s, j) => (j === idx ? { ...s, text: e.target.value } : s)) : prev,
                      )
                    }
                  />
                </section>
              ))}
              <div className="rounded-2xl bg-navy p-5 text-white">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <BookOpen className="h-4 w-4 text-gold-soft" aria-hidden />
                  {tr.pm.flowScopusAi}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/75">{tr.pm.flowScopusNote}</p>

                <label className="mt-4 block text-[11px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-scopus-prompt">
                  {tr.pm.flowScopusPromptLabel}
                </label>
                <textarea
                  id="pm-scopus-prompt"
                  rows={5}
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  value={scopusPrompt}
                  onChange={(e) => setScopusPrompt(e.target.value)}
                />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copy(scopusPrompt, 'scopus')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/10"
                  >
                    {copied === 'scopus' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                    {copied === 'scopus' ? tr.pm.copied : tr.pm.flowScopusCopyPrompt}
                  </button>
                  <a
                    href={SCOPUS_AI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                  >
                    Scopus AI
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>

                <label className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-scopus-draft">
                  {tr.pm.flowScopusImportLabel}
                </label>
                <p className="mt-1 text-[11px] leading-snug text-white/60">{tr.pm.flowScopusImportHint}</p>
                <textarea
                  id="pm-scopus-draft"
                  rows={4}
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                  value={scopusText}
                  onChange={(e) => setScopusText(e.target.value)}
                  placeholder={tr.pm.flowScopusImportHint}
                />
                <button
                  type="button"
                  onClick={insertScopusText}
                  disabled={!scopusText.trim()}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-3.5 py-1.5 text-[11px] font-bold text-gold-soft transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  {tr.pm.flowScopusInsert}
                </button>

                <label className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-scopus-csv">
                  {tr.pm.flowScopusCsvLabel}
                </label>
                <p className="mt-1 text-[11px] leading-snug text-white/60">{tr.pm.flowScopusCsvHint}</p>
                <input
                  id="pm-scopus-csv"
                  type="file"
                  accept=".csv,text/csv"
                  className="mt-2 block w-full text-xs text-white/80 file:mr-3 file:rounded-full file:border file:border-white/25 file:bg-white/10 file:px-3 file:py-1.5 file:text-[11px] file:font-bold file:text-white"
                  onChange={(e) => void handleCsvFile(e.target.files?.[0] ?? null)}
                />
                {refsMsg && (
                  <p className="mt-2 text-[11px] font-semibold text-emerald-300" role="status">{refsMsg}</p>
                )}
                {refs.length > 0 && (
                  <>
                    <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
                      {refs.map((r, i) => (
                        <li key={`${r.title}-${i}`} className="rounded-xl bg-white/5 p-3">
                          <p className="text-xs font-bold leading-snug">{r.title}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-white/65">
                            {[r.authors, r.year && `(${r.year})`, r.source].filter(Boolean).join(' · ')}
                            {r.doi && (
                              <>
                                {' '}
                                <a
                                  href={`https://doi.org/${r.doi}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold text-gold-soft underline-offset-2 hover:underline"
                                >
                                  doi:{r.doi}
                                </a>
                              </>
                            )}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => citeRef(r)}
                              className="rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-white/10"
                            >
                              {tr.pm.flowScopusCite}: {citeLabel(r)}
                            </button>
                            <button
                              type="button"
                              onClick={() => appendRefLines([formatRef(r)])}
                              className="rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-white/10"
                            >
                              + {tr.pm.flowScopusAddRef}
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => appendRefLines(refs.map(formatRef))}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden />
                      {tr.pm.flowScopusAddRefs}
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="border-t border-gray-100 px-6 py-4">
              <label className={labelCls} htmlFor="pm-decl">{tr.pm.flowDeclTitle}</label>
              <textarea
                id="pm-decl"
                rows={3}
                className={`${fieldCls} mt-1.5 resize-y`}
                value={declText}
                onChange={(e) => setDeclText(e.target.value)}
                placeholder={tr.pm.flowDeclLabel}
              />
              <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs font-medium leading-relaxed text-navy">
                <input
                  type="checkbox"
                  checked={declOwn}
                  onChange={(e) => setDeclOwn(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#B6252A]"
                />
                {tr.pm.flowDeclOwn}
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 bg-surface-strong px-6 py-4">
              <button
                type="button"
                onClick={submitValidation}
                disabled={submitMsg === 'saving'}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitMsg === 'saving' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                {tr.pm.flowSubmitValidation}
              </button>
              {submittedId && (
                <button
                  type="button"
                  onClick={loadQueue}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-navy transition hover:border-brand/40"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                  {tr.pm.flowLoadQueue}
                </button>
              )}
              {submittedId && <span className="font-mono text-[10px] text-navy-muted">ID {submittedId.slice(0, 8)}…</span>}
            </div>
            {submitMsg && submitMsg !== 'saving' && (
              <p className="mx-6 mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium leading-relaxed text-emerald-800" role="status">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {submitMsg}
              </p>
            )}
            <div className="mx-6 mb-6 rounded-2xl border border-brand/20 bg-brand/5 p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-navy">
                <BookOpen className="h-4 w-4 text-brand" aria-hidden />
                {tr.pm.flowTrackTitle}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-navy-muted">{tr.pm.flowTrackHint}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  id="pm-track-id"
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="w-72 rounded-lg border border-gray-200 bg-white px-3 py-2 font-mono text-xs text-navy placeholder:text-navy-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
                <button
                  type="button"
                  onClick={() => void checkTrack()}
                  disabled={trackBusy || !trackId.trim()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-navy-light disabled:opacity-60"
                >
                  {trackBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />}
                  {tr.pm.flowTrackButton}
                </button>
                {trackDraft && (
                  <button
                    type="button"
                    onClick={downloadTrack}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-700"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden />
                    {tr.pm.flowTrackDownload}
                  </button>
                )}
              </div>
              {trackMsg && (
                <p className="mt-2 text-[11px] font-semibold text-navy" role="status">{trackMsg}</p>
              )}
              {trackDraft && (
                <pre className="mt-3 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-3 text-[11px] leading-relaxed text-navy">
                  {trackContent(trackDraft)}
                </pre>
              )}
            </div>
          </div>
        )}

        {/* Panel validasi dosen */}
        <div className="mt-8 rounded-2xl border border-navy/70 bg-navy p-6 text-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold">
                <ShieldCheck className="h-4 w-4 text-gold-soft" aria-hidden />
                {tr.pm.flowLecturerTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">{tr.pm.flowLecturerHint}</p>
            </div>
            <button
              type="button"
              onClick={loadQueue}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden />
              {tr.pm.flowLoadQueue}
            </button>
          </div>
          {lecturerEmail ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {lecturerEmail}
              </span>
              <button
                type="button"
                onClick={async () => {
                  await lecturerSignOut();
                  setLecturerEmail(null);
                  setQueue([]);
                  setQueueLoaded(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/10"
              >
                {tr.pm.flowLecturerSignOut}
              </button>
            </div>
          ) : (
            <form
              className="mt-4 flex flex-wrap items-end gap-2"
              onSubmit={async (e) => {
                e.preventDefault();
                setLoginBusy(true);
                setLoginError(null);
                const r = await lecturerSignIn(loginEmail.trim(), loginPass);
                setLoginBusy(false);
                if (r.error) {
                  setLoginError(tr.pm.flowLecturerError);
                } else {
                  setLoginPass('');
                  void loadQueue();
                }
              }}
            >
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-login-email">
                  {tr.pm.flowLecturerEmail}
                </label>
                <input
                  id="pm-login-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="mt-1 w-52 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-login-pass">
                  {tr.pm.flowLecturerPassword}
                </label>
                <input
                  id="pm-login-pass"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="mt-1 w-44 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <button
                type="submit"
                disabled={loginBusy}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft disabled:opacity-60"
              >
                {loginBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />}
                {tr.pm.flowLecturerSignIn}
              </button>
              <p className="w-full text-[11px] leading-snug text-white/60">{tr.pm.flowLecturerHint}</p>
            </form>
          )}
          {loginError && (
            <p className="mt-2 text-[11px] font-semibold text-red-300" role="alert">{loginError}</p>
          )}
          {queueLoaded && queue.length === 0 && (
            <p className="mt-4 text-xs text-white/70">{tr.pm.flowNoQueue}</p>
          )}
          <ul className="mt-4 divide-y divide-white/10">
            {queue.map((item) => {
              const st = submissionStatus(item);
              const badge =
                st === 'approved'
                  ? 'bg-emerald-500/20 text-emerald-200'
                  : st === 'rejected'
                    ? 'bg-red-500/20 text-red-200'
                    : st === 'draft-ready'
                      ? 'bg-sky-500/20 text-sky-200'
                      : 'bg-amber-500/20 text-amber-200';
              const badgeIcon =
                st === 'approved' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                ) : st === 'rejected' ? (
                  <XCircle className="h-3.5 w-3.5" aria-hidden />
                ) : st === 'draft-ready' ? (
                  <FileText className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Hourglass className="h-3.5 w-3.5" aria-hidden />
                );
              const badgeLabel =
                st === 'approved'
                  ? tr.pm.flowStatusApproved
                  : st === 'rejected'
                    ? tr.pm.flowStatusRejected
                    : st === 'draft-ready'
                      ? tr.pm.flowStatusDraftReady
                      : tr.pm.flowStatusPending;
              return (
                <li key={item.id} className="flex flex-col gap-2.5 py-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold leading-snug">
                      {item.judul}{' '}
                      <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase">
                        {item.jenis === 'ta' ? tr.pm.taWord : 'PKM'}
                      </span>
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">{item.ringkasan}</p>
                    <p className="mt-1 font-mono text-[10px] text-white/40">
                      {item.id.slice(0, 8)}… · {new Date(item.created_at).toLocaleDateString(locale === 'en' ? 'en-US' : 'id-ID')}
                    </p>
                  </div>
                  <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${badge}`}>
                    {badgeIcon}
                    {badgeLabel}
                  </span>
                  {st === 'pending' && (
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        disabled={decidingId === item.id}
                        onClick={() => decide(item, 'approved')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-500 disabled:opacity-60"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                        {tr.pm.flowApprove}
                      </button>
                      <button
                        type="button"
                        disabled={decidingId === item.id}
                        onClick={() => decide(item, 'rejected')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/10 disabled:opacity-60"
                      >
                        <XCircle className="h-3.5 w-3.5" aria-hidden />
                        {tr.pm.flowReject}
                      </button>
                    </div>
                  )}
                  {lecturerEmail && (
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <a
                        href={SCOPUS_AI_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-3.5 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden />
                        {tr.pm.flowLecEditDraft}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                      <button
                        type="button"
                        onClick={() => openLecEditor(item)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/30 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden />
                        {tr.pm.flowLecManage}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {lecItem && lecturerEmail && (
            <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="flex items-center gap-2 text-sm font-bold">
                <BookOpen className="h-4 w-4 text-gold-soft" aria-hidden />
                {tr.pm.flowLecEditDraft} — {lecItem.judul}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copy(lecPrompt, 'lecPrompt')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/10"
                >
                  {copied === 'lecPrompt' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                  {copied === 'lecPrompt' ? tr.pm.copied : tr.pm.flowScopusCopyPrompt}
                </button>
                <a
                  href={SCOPUS_AI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft"
                >
                  Scopus AI
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
              <textarea
                readOnly
                rows={4}
                value={lecPrompt}
                className="mt-2 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white/85 focus:outline-none"
              />
              <label className="mt-4 block text-[11px] font-bold uppercase tracking-wider text-white/60">
                {SECTION_LABELS.latar?.[locale] ?? 'Latar Belakang'}
              </label>
              <textarea
                rows={4}
                value={lecMasalah}
                onChange={(e) => setLecMasalah(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <label className="mt-4 block text-[11px] font-bold uppercase tracking-wider text-white/60">
                {SECTION_LABELS.tujuan?.[locale] ?? 'Tujuan'}
              </label>
              <textarea
                rows={3}
                value={lecTujuan}
                onChange={(e) => setLecTujuan(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <label className="mt-4 block text-[11px] font-bold uppercase tracking-wider text-white/60">
                {SECTION_LABELS.metode?.[locale] ?? 'Metode'}
              </label>
              <textarea
                rows={6}
                value={lecMetode}
                onChange={(e) => setLecMetode(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <label className="mt-4 block text-[11px] font-bold uppercase tracking-wider text-white/60">
                {tr.pm.flowScopusImportLabel}
              </label>
              <textarea
                rows={4}
                value={lecScopusText}
                onChange={(e) => setLecScopusText(e.target.value)}
                placeholder={tr.pm.flowScopusImportHint}
                className="mt-1.5 w-full resize-y rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs leading-relaxed text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <button
                type="button"
                onClick={insertLecText}
                disabled={!lecScopusText.trim()}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-3.5 py-1.5 text-[11px] font-bold text-gold-soft transition hover:bg-white/10 disabled:opacity-40"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                {tr.pm.flowLecInsertToMethod}
              </button>
              <label className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-white/60" htmlFor="pm-lec-csv">
                {tr.pm.flowScopusCsvLabel}
              </label>
              <input
                id="pm-lec-csv"
                type="file"
                accept=".csv,text/csv"
                className="mt-2 block w-full text-xs text-white/80 file:mr-3 file:rounded-full file:border file:border-white/25 file:bg-white/10 file:px-3 file:py-1.5 file:text-[11px] file:font-bold file:text-white"
                onChange={(e) => void handleLecCsv(e.target.files?.[0] ?? null)}
              />
              {lecRefs.length > 0 && (
                <>
                  <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto pr-1">
                    {lecRefs.map((r, i) => (
                      <li key={`${r.title}-${i}`} className="rounded-xl bg-white/5 p-3">
                        <p className="text-xs font-bold leading-snug">{r.title}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-white/65">
                          {[r.authors, r.year && `(${r.year})`, r.source].filter(Boolean).join(' · ')}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setLecMetode((prev) => `${prev.trimEnd()} ${citeLabel(r)}`)
                          }
                          className="mt-2 rounded-full border border-white/25 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-white/10"
                        >
                          {tr.pm.flowScopusCite}: {citeLabel(r)}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      setLecMetode((prev) =>
                        [prev.trim(), '', pustakaLabel, ...lecRefs.map(formatRef)]
                          .filter(Boolean)
                          .join('\n'),
                      )
                    }
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/10"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden />
                    {tr.pm.flowScopusAddRefs}
                  </button>
                </>
              )}
              <p className="mt-4 flex items-start gap-1.5 text-[11px] leading-snug text-white/70" role="note">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-soft" aria-hidden />
                {tr.pm.flowLecPublishNote}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={lecBusy}
                  onClick={() => void saveLec(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 disabled:opacity-60"
                >
                  {lecBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />}
                  {tr.pm.flowLecSaveDraft}
                </button>
                <button
                  type="button"
                  disabled={lecBusy}
                  onClick={() => void saveLec(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-navy transition hover:bg-gold-soft disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden />
                  {tr.pm.flowLecPublish}
                </button>
              </div>
              {lecMsg && (
                <p className="mt-2 text-[11px] font-semibold text-emerald-300" role="status">{lecMsg}</p>
              )}
            </div>
          )}
          {submittedId && analysis && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  const text = buildShareText({ nama: '', nim: '', jenis, judul: titles[chosen ?? 0] }, analysis);
                  window.open(`https://wa.me/6281293047571?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
              >
                <Send className="h-3.5 w-3.5" aria-hidden />
                {tr.pm.waSend}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
