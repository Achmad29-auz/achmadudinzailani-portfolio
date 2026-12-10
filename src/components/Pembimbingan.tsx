import { useMemo, useState } from 'react';
import {
  Sparkles,
  ClipboardList,
  Database,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Copy,
  Download,
  Send,
  RefreshCw,
  Target,
  Layers,
  ShieldCheck,
  ExternalLink,
  Loader2,
  GraduationCap,
  Rocket,
  FileText,
} from 'lucide-react';
import { AREAS } from '@/data/expertise';
import { DATA_SOURCES, KIND_LABEL, type SourceKind } from '@/data/dataSources';
import {
  analyze,
  validateDraft,
  type Analysis,
  type Jenis,
} from '@/lib/engine';
import {
  saveSubmission,
  buildShareText,
  listSubmissions,
  supabaseEnabled,
} from '@/lib/storage';
import { exportSubmissionsDocx, exportSubmissionsPdf } from '@/lib/exportDoc';
import { llmEnabled, proposeTitles } from '@/lib/llm';
import { Gauge, Radar, BarRow } from '@/components/charts';

const KIND_ORDER: SourceKind[] = ['literasi', 'data', 'dataset', 'standar'];

const STEPS = [
  {
    icon: ClipboardList,
    title: 'Kirim draf',
    desc: 'Isi judul, rumusan masalah, tujuan, dan metode — baik untuk Tugas Akhir maupun PKM.',
  },
  {
    icon: Sparkles,
    title: 'Analisis selaras',
    desc: 'Mesin AI mencocokkan draf dengan tiga arah riset, mengukur konsistensi tujuan, dan menilai kelayakan data.',
  },
  {
    icon: Lightbulb,
    title: 'Terima arah',
    desc: 'Dashboard menampilkan skor, judul alternatif, sumber data valid, dan daftar perbaikan berurutan.',
  },
];

const fieldCls =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy-muted/60 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-navy-muted';

export default function Pembimbingan() {
  const [jenis, setJenis] = useState<Jenis>('ta');
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [judul, setJudul] = useState('');
  const [masalah, setMasalah] = useState('');
  const [tujuan, setTujuan] = useState('');
  const [metode, setMetode] = useState('');
  const [sumber, setSumber] = useState<string[]>([]);

  const [errors, setErrors] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [busy, setBusy] = useState(false);
  const [llmBusy, setLlmBusy] = useState(false);
  const [llmTitles, setLlmTitles] = useState<string[] | null>(null);
  const [saveState, setSaveState] = useState<string | null>(null);
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const grouped = useMemo(() => {
    const g: Record<string, typeof DATA_SOURCES> = {};
    for (const s of DATA_SOURCES) {
      (g[s.kind] ||= []).push(s);
    }
    return g;
  }, []);

  const toggleSumber = (id: string) =>
    setSumber((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const runAnalysis = () => {
    const draft = { jenis, judul, masalah, tujuan, metode, sumberData: sumber };
    const errs = validateDraft(draft);
    setErrors(errs);
    if (errs.length) return;
    setBusy(true);
    setLlmTitles(null);
    setSaveState(null);
    // beri jeda singkat agar transisi terasa wajar (analisis tetap lokal)
    window.setTimeout(() => {
      setAnalysis(analyze(draft));
      setBusy(false);
      document
        .getElementById('hasil-analisis')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 420);
  };

  const reset = () => {
    setAnalysis(null);
    setErrors([]);
    setSaveState(null);
    setLlmTitles(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const runLlm = async () => {
    if (!analysis) return;
    setLlmBusy(true);
    const res = await proposeTitles({
      jenis,
      judul,
      masalah,
      tujuan,
      metode,
      area: analysis.areas[0]?.short ?? '',
    });
    setLlmTitles(res?.titles?.length ? res.titles : []);
    setLlmBusy(false);
  };

  const simpan = async () => {
    if (!analysis) return;
    setSaveState('saving');
    const res = await saveSubmission({
      jenis,
      nama,
      nim,
      judul,
      masalah,
      tujuan,
      metode,
      sumber_data: sumber,
      skor: analysis.overall,
      ringkasan: `${analysis.grade} — ${analysis.dimensions
        .map((d) => `${d.label} ${d.score}`)
        .join(' · ')}`,
      analisis: analysis,
    });
    setSaveState(
      res.ok
        ? res.channel === 'supabase'
          ? 'Tersimpan di server. Achmad Udin Zailani menerima ringkasan untuk ditinjau.'
          : 'Tersimpan di perangkat ini (server belum aktif). Unduh atau salin untuk dikirim.'
        : `Gagal menyimpan: ${res.error}`,
    );
  };

  const kirimRingkasan = () => {
    if (!analysis) return;
    const text = buildShareText({ nama, nim, jenis, judul }, analysis);
    window.open(
      `https://wa.me/6281293047571?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener',
    );
  };

  const unduhDokumen = async (format: 'pdf' | 'docx') => {
    const items = await listSubmissions();
    if (items.length === 0) {
      setDownloadMsg(
        'Belum ada data tersimpan untuk diunduh. Kirim draf terlebih dahulu.',
      );
      return;
    }
    if (format === 'pdf') exportSubmissionsPdf(items);
    else exportSubmissionsDocx(items);
    setDownloadMsg(
      `${format === 'pdf' ? 'PDF' : 'DOCX'} (${items.length} draf) mulai diunduh.`,
    );
    window.setTimeout(() => setDownloadMsg(null), 4000);
  };

  const dimensi = analysis?.dimensions ?? [];
  const radarAxes = dimensi.map((d) => ({
    label: d.label.split(' ')[0],
    value: d.score,
  }));

  return (
    <section id="pembimbingan" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          PEMBIMBINGAN &amp; PENDAMPINGAN PROPOSAL
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Ajukan draf proposal — lihat sejalan mana dengan arah riset
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-muted sm:text-base">
          Platform terbuka untuk mahasiswa Tugas Akhir dan PKM. Draf Anda
          dianalisis terhadap tiga arah riset yang saya pegang, lalu
          dikembalikan berupa skor, judul alternatif, sumber data yang valid,
          dan daftar perbaikan — semuanya bisa dikaji lebih lanjut.
        </p>

        {/* tiga langkah */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <span className="absolute right-4 top-4 font-mono text-[11px] font-bold text-navy-muted/50">
                0{i + 1}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-sm font-bold text-navy">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-navy-muted">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* ── Formulir ───────────────────────────────────────── */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-surface-strong px-6 py-4">
            <div className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-brand" aria-hidden />
              <h3 className="text-sm font-bold text-navy">Formulir draf proposal</h3>
            </div>
            <div className="flex rounded-full border border-gray-200 bg-white p-1">
              {(
                [
                  { k: 'ta', label: 'Tugas Akhir', icon: GraduationCap },
                  { k: 'pkm', label: 'PKM', icon: Rocket },
                ] as const
              ).map(({ k, label, icon: Icon }) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setJenis(k)}
                  aria-pressed={jenis === k}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    jenis === k
                      ? 'bg-brand text-white shadow-sm'
                      : 'text-navy-muted hover:text-navy'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-2">
            <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">
              <div>
                <label className={labelCls} htmlFor="pm-nama">Nama mahasiswa</label>
                <input
                  id="pm-nama"
                  className={`${fieldCls} mt-1.5`}
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama lengkap"
                  autoComplete="name"
                />
              </div>
              <div>
                <label className={labelCls} htmlFor="pm-nim">NIM</label>
                <input
                  id="pm-nim"
                  className={`${fieldCls} mt-1.5`}
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Nomor induk mahasiswa"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className={labelCls} htmlFor="pm-judul">
                Judul proposal
              </label>
              <input
                id="pm-judul"
                className={`${fieldCls} mt-1.5`}
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder={
                  jenis === 'ta'
                    ? 'mis. Rancang Bangun Asisten Kampus Berbasis RAG dengan Evaluasi Keterlacakan Jawaban'
                    : 'mis. Penerapan Chatbot RAG untuk Meningkatkan Literasi AI di UMKM'
                }
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelCls} htmlFor="pm-masalah">
                Rumusan masalah / latar belakang
              </label>
              <textarea
                id="pm-masalah"
                rows={4}
                className={`${fieldCls} mt-1.5 resize-y`}
                value={masalah}
                onChange={(e) => setMasalah(e.target.value)}
                placeholder="Apa yang sedang terjadi, celah apa yang ditemukan, dan siapa yang terdampak?"
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="pm-tujuan">
                Tujuan penelitian
              </label>
              <textarea
                id="pm-tujuan"
                rows={4}
                className={`${fieldCls} mt-1.5 resize-y`}
                value={tujuan}
                onChange={(e) => setTujuan(e.target.value)}
                placeholder="Apa yang ingin dicapai — tulis dengan kata kerja terukur."
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="pm-metode">
                Metode / pendekatan
              </label>
              <textarea
                id="pm-metode"
                rows={4}
                className={`${fieldCls} mt-1.5 resize-y`}
                value={metode}
                onChange={(e) => setMetode(e.target.value)}
                placeholder="Teknik, tahapan, dan cara memvalidasi hasil."
              />
            </div>

            {/* pilihan database / sumber data */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-brand" aria-hidden />
                <span className={labelCls}>
                  Sumber data yang akan dipakai (semua sudah diverifikasi)
                </span>
                <span className="ml-auto font-mono text-[11px] font-bold text-navy-muted">
                  {sumber.length} dipilih
                </span>
              </div>
              <div className="mt-3 space-y-3">
                {KIND_ORDER.map((kind) => (
                  <div key={kind}>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-navy-muted/70">
                      {KIND_LABEL[kind]}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {grouped[kind].map((s) => {
                        const on = sumber.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => toggleSumber(s.id)}
                            aria-pressed={on}
                            title={s.best}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                              on
                                ? 'border-brand bg-brand text-white'
                                : 'border-gray-200 bg-white text-navy-muted hover:border-brand/40 hover:text-navy'
                            }`}
                          >
                            {s.name}
                            {s.state === 'bot-block' && (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${on ? 'bg-white/70' : 'bg-emerald-500'}`}
                                aria-hidden
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-navy-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
                Titik hijau = terverifikasi 10 Des 2026. Tidak ada sumber yang
                dimasukkan tanpa uji resolve.
              </p>
            </div>
          </div>

          {errors.length > 0 && (
            <div className="mx-6 mb-5 flex items-start gap-2.5 rounded-xl border border-brand/30 bg-brand/5 px-4 py-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <ul className="space-y-1 text-xs font-medium text-navy">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 bg-surface-strong px-6 py-4">
            <button
              type="button"
              onClick={runAnalysis}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden />
              )}
              {busy ? 'Menganalisis…' : 'Analisis draf saya'}
            </button>
            <p className="text-[11px] leading-snug text-navy-muted">
              Analisis berjalan di perangkat Anda — draf tidak dikirim ke mana
              pun sampai Anda menekan simpan.
            </p>
          </div>
        </div>

        {/* ── Dashboard hasil ────────────────────────────────── */}
        {analysis && (
          <div id="hasil-analisis" className="mt-8 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Target className="h-4 w-4 text-brand" aria-hidden />
                <h3 className="text-sm font-bold text-navy">
                  Dashboard analisis — {jenis === 'ta' ? 'Tugas Akhir' : 'PKM'}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-bold text-navy transition hover:border-brand/40"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                  Analisis ulang
                </button>
                <button
                  type="button"
                  onClick={simpan}
                  disabled={saveState === 'saving'}
                  className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-bold text-white transition hover:bg-navy-light disabled:opacity-60"
                >
                  {saveState === 'saving' ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  ) : (
                    <Send className="h-3.5 w-3.5" aria-hidden />
                  )}
                  Kirim untuk ditinjau
                </button>
              </div>
            </div>

            {saveState && saveState !== 'saving' && (
              <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                {saveState}
              </p>
            )}

            {/* ringkasan atas */}
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <Gauge
                  value={analysis.overall}
                  label={analysis.grade}
                  sub={`Draf ${jenis === 'ta' ? 'Tugas Akhir' : 'PKM'} · ${analysis.stats.jumlahSumber} sumber data`}
                />
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-brand" aria-hidden />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                    Lima dimensi
                  </h4>
                </div>
                <div className="mt-2">
                  <Radar axes={radarAxes} size={240} />
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-brand" aria-hidden />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                    Kecocokan arah riset
                  </h4>
                </div>
                <div className="mt-5 space-y-4">
                  {analysis.areas.map((a) => (
                    <BarRow
                      key={a.id}
                      label={a.short}
                      value={a.score}
                      color={a.color}
                      hint={
                        a.matched.length
                          ? `${a.matched.length} istilah terdeteksi`
                          : 'belum ada irisan istilah'
                      }
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* detail dimensi + konsistensi */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                  Rincian penilaian
                </h4>
                <ul className="mt-4 space-y-3.5">
                  {dimensi.map((d) => (
                    <li key={d.key}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-xs font-bold text-navy">
                          {d.label}
                          <span className="ml-1.5 font-mono text-[10px] font-normal text-navy-muted">
                            bobot {Math.round(d.weight * 100)}%
                          </span>
                        </span>
                        <span className="font-mono text-xs font-bold text-navy-muted">
                          {d.score}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-strong">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.max(2, d.score)}%`,
                            backgroundColor:
                              d.score >= 70
                                ? '#15803D'
                                : d.score >= 50
                                  ? '#B45F3C'
                                  : '#C8102E',
                          }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-navy-muted">
                        {d.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                  Konsistensi judul ↔ tujuan
                </h4>
                <p className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-navy">
                    {analysis.consistency.overlap}
                    <span className="text-lg font-bold text-navy-muted">%</span>
                  </span>
                  <span className="text-xs font-semibold text-navy-muted">
                    tumpang tindih kata kunci · skor konsistensi{' '}
                    <strong className="text-navy">
                      {analysis.consistency.score}
                    </strong>
                  </span>
                </p>
                {analysis.consistency.issues.length === 0 ? (
                  <p className="mt-3 flex items-start gap-2 rounded-xl bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    Judul, masalah, dan tujuan sudah saling menopang.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {analysis.consistency.issues.map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 rounded-xl bg-surface-strong px-3.5 py-2.5 text-xs leading-snug text-navy"
                      >
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" aria-hidden />
                        {i}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 border-t border-gray-100 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-navy-muted">
                    Kata kunci terdeteksi
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {analysis.matchedTerms.length ? (
                      analysis.matchedTerms.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand"
                        >
                          {t}
                        </span>
                      ))
                    ) : (
                      <span className="text-[11px] text-navy-muted">
                        Belum ada istilah arah riset yang terbaca.
                      </span>
                    )}
                  </div>
                  {analysis.missingTerms.length > 0 && (
                    <>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-navy-muted">
                        Belum muncul — pertimbangkan
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {analysis.missingTerms.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-dashed border-gray-300 px-2.5 py-1 text-[11px] font-medium text-navy-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* judul alternatif */}
            <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-ember" aria-hidden />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                    Usulan judul — selaras dengan draf Anda
                  </h4>
                </div>
                {llmEnabled && (
                  <button
                    type="button"
                    onClick={runLlm}
                    disabled={llmBusy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/5 px-3 py-1.5 text-[11px] font-bold text-brand transition hover:bg-brand/10 disabled:opacity-60"
                  >
                    {llmBusy ? (
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden />
                    ) : (
                      <Sparkles className="h-3 w-3" aria-hidden />
                    )}
                    Perhalus dengan model bahasa besar
                  </button>
                )}
              </div>

              <ol className="mt-4 grid gap-3 md:grid-cols-3">
                {[...(llmTitles ?? []), ...analysis.titles.map((t) => t.title)]
                  .slice(0, 3)
                  .map((t, i) => {
                    const fit = analysis.titles[i]?.fit ?? analysis.overall;
                    return (
                      <li
                        key={`${t}-${i}`}
                        className="flex flex-col rounded-xl border border-gray-100 bg-surface p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-navy-muted">
                            OPSI {i + 1}
                          </span>
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-700 shadow-sm">
                            {fit} cocok
                          </span>
                        </div>
                        <p className="mt-2.5 flex-1 text-sm font-semibold leading-snug text-navy">
                          {t}
                        </p>
                        <button
                          type="button"
                          onClick={() => copy(t, `t-${i}`)}
                          className="mt-3 inline-flex items-center gap-1.5 self-start rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-navy-muted shadow-sm transition hover:text-brand"
                        >
                          {copied === `t-${i}` ? (
                            <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-hidden />
                          ) : (
                            <Copy className="h-3 w-3" aria-hidden />
                          )}
                          {copied === `t-${i}` ? 'Tersalin' : 'Salin judul'}
                        </button>
                      </li>
                    );
                  })}
              </ol>

              {llmTitles !== null && llmTitles.length === 0 && (
                <p className="mt-3 text-[11px] text-navy-muted">
                  Model bahasa besar belum aktif di server. Gunakan tiga usulan
                  di atas — sudah dihasilkan dari draf Anda.
                </p>
              )}
            </div>

            {/* sumber data direkomendasikan */}
            <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-brand" aria-hidden />
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                  Sumber data valid yang disarankan
                </h4>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {analysis.recommendedSources.map(({ source, reason }) => (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-xl border border-gray-100 bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-navy group-hover:text-brand">
                        {source.name}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-navy-muted group-hover:text-brand"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-navy-muted/80">
                      {source.keeper}
                    </p>
                    <p className="mt-2 flex-1 text-[11px] leading-snug text-navy-muted">
                      {reason}
                    </p>
                    <p className="mt-2 font-mono text-[10px] text-emerald-700">
                      ✓ diverifikasi {source.verified}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* tindakan perbaikan */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-navy/80 bg-navy text-white shadow-sm">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden />
                  Urutan perbaikan
                </span>
                <span className="font-mono text-[10px] tracking-wider text-white/50">
                  {analysis.actions.length} langkah
                </span>
              </div>
              <ol className="divide-y divide-white/8 px-6">
                {analysis.actions.map((a, i) => (
                  <li key={a.text} className="flex items-start gap-3 py-3.5">
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-white/40">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <span
                        className={`mr-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          a.priority === 'tinggi'
                            ? 'bg-brand text-white'
                            : a.priority === 'sedang'
                              ? 'bg-ember text-white'
                              : 'bg-white/15 text-white/80'
                        }`}
                      >
                        {a.priority}
                      </span>
                      <span className="text-sm leading-relaxed text-white/85">
                        {a.text}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 bg-white/5 px-6 py-4">
                <button
                  type="button"
                  onClick={kirimRingkasan}
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-700"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden />
                  Kirim ringkasan via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copy(buildShareText({ nama, nim, jenis, judul }, analysis), 'all')
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  {copied === 'all' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden />
                  )}
                  {copied === 'all' ? 'Tersalin' : 'Salin ringkasan'}
                </button>
                <button
                  type="button"
                  onClick={() => unduhDokumen('pdf')}
                  title="Unduh semua draf tersimpan sebagai PDF"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden />
                  Unduh PDF
                </button>
                <button
                  type="button"
                  onClick={() => unduhDokumen('docx')}
                  title="Unduh semua draf tersimpan sebagai DOCX (Word)"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  Unduh DOCX
                </button>
                {downloadMsg && (
                  <span className="w-full text-[11px] font-medium text-emerald-300">
                    {downloadMsg}
                  </span>
                )}
                <span className="ml-auto font-mono text-[10px] text-white/40">
                  {supabaseEnabled ? 'server aktif' : 'penyimpanan lokal'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* catatan transparansi */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Sumber terverifikasi',
              desc: 'Seluruh tautan diuji resolve. Domain mati dicatat dan tidak dipakai.',
            },
            {
              icon: Target,
              title: 'Skor bisa ditelusuri',
              desc: 'Setiap skor punya catatan dan daftar istilah pemicunya — bukan angka misterius.',
            },
            {
              icon: Sparkles,
              title: 'Manusia tetap menentukan',
              desc: 'Agent AI menyiapkan ringkasan; keputusan akhir ada di Achmad Udin Zailani.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-bold text-navy">{title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-navy-muted">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 flex items-center gap-1.5 text-[11px] text-navy-muted">
          <ArrowRight className="h-3.5 w-3.5 text-brand" aria-hidden />
          Tiga arah riset yang dipakai sebagai acuan:{' '}
          {AREAS.map((a) => a.short).join(' · ')}
        </p>
      </div>
    </section>
  );
}
