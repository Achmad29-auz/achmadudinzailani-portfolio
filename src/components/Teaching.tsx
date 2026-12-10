import { Cpu, GraduationCap, Users, Handshake, ArrowRight } from 'lucide-react';

const TOPICS = [
  'Machine Learning',
  'Software Engineering',
  'Human-Computer Interaction (HCI)',
  'Data & AI',
];

const MENTORING = [
  'Tugas Akhir (TA)',
  'Riset mahasiswa',
  'PKM (Program Kreativitas Mahasiswa)',
];

const PRINCIPLES = [
  {
    icon: Cpu,
    title: 'Project-based learning',
    desc: 'Mahasiswa belajar dengan membangun solusi nyata, bukan sekadar teori di atas kertas.',
  },
  {
    icon: Handshake,
    title: 'Human-AI collaboration yang bertanggung jawab',
    desc: 'AI menjadi mitra berpikir, sambil menjaga integritas akademik dan tanggung jawab etis.',
  },
];

export default function Teaching() {
  return (
    <section id="pengajaran" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          PENGAJARAN & PEMBIMBINGAN
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Belajar dengan membangun
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="text-lg font-bold text-navy">Topik Kuliah</h3>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {TOPICS.map((t) => (
                <li
                  key={t}
                  className="rounded-xl bg-surface-strong border border-brand/10 px-4 py-3 text-sm font-semibold text-navy"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember/10 text-ember">
                <Users className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="text-lg font-bold text-navy">Pembimbingan</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-3">
              {MENTORING.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-ember-soft border border-ember/20 px-4 py-2 text-sm font-semibold text-ember"
                >
                  {m}
                </li>
              ))}
            </ul>
            <a
              href="#pembimbingan"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition hover:gap-2.5"
            >
              Buka platform pendampingan proposal
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-2 text-xs leading-relaxed text-navy-muted">
              Kirim draf TA atau PKM, lalu lihat sejalan mana dengan arah riset
              — lengkap dengan judul alternatif dan sumber data valid.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy/5 text-navy">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h4 className="text-sm font-bold text-navy">{title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
