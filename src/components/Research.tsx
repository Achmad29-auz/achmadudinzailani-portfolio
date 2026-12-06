import { Landmark, HeartPulse, Store } from 'lucide-react';

const RESEARCH = [
  {
    icon: Landmark,
    title: 'Human-Centered AI untuk Layanan Publik & Kampus',
    desc: 'Mengembangkan chatbot berbasis RAG yang transparan dan bisa diaudit, sehingga jawaban layanan kampus selalu dapat dilacak kembali ke sumber yang jelas.',
    tags: ['RAG', 'Transparansi', 'Auditabilitas'],
  },
  {
    icon: HeartPulse,
    title: 'AI untuk Kesejahteraan & Kesehatan Mental',
    desc: 'Merancang sistem pendukung kesejahteraan yang adaptif terhadap budaya, dengan perhatian penuh pada etika, privasi, dan batas antara psychoeducation dan diagnosis.',
    tags: ['Adaptif budaya', 'Etika', 'Privasi'],
  },
  {
    icon: Store,
    title: 'AI untuk UMKM & Pendidikan',
    desc: 'Membangun asisten digital dan literasi AI yang aman serta hemat komputasi (compute-aware), agar UMKM dan kampus bisa mengadopsi AI tanpa biaya berlebih.',
    tags: ['Asisten digital', 'Literasi AI', 'Compute-aware'],
  },
];

export default function Research() {
  return (
    <section id="riset" className="py-20 sm:py-24 bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">RISET & FOKUS</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Tiga arah riset, satu tujuan: teknologi yang melayani manusia
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {RESEARCH.map(({ icon: Icon, title, desc, tags }) => (
            <article
              key={title}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug text-navy">
                {title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-muted">
                {desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-navy-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
