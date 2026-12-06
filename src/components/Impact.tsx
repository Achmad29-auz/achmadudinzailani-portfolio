import { MessageSquareText, LayoutTemplate, HeartHandshake, Bot } from 'lucide-react';

const PROJECTS = [
  {
    icon: MessageSquareText,
    name: 'TanyaKampus',
    desc: 'RAG chatbot akademik yang menjawab pertanyaan kampus dengan jawaban berbasis sumber yang transparan dan bisa diaudit.',
    tag: 'RAG Chatbot',
  },
  {
    icon: LayoutTemplate,
    name: 'LayananCerdas',
    desc: 'Template AI siap pakai untuk layanan publik dan UMKM, agar adopsi teknologi tidak lagi memerlukan tim besar.',
    tag: 'Layanan Publik & UMKM',
  },
  {
    icon: HeartHandshake,
    name: 'SahabatTenang-ID/MY',
    desc: 'Psychoeducation adaptif budaya untuk kesejahteraan mental — psychoeducation, bukan diagnosis.',
    tag: 'Psychoeducation, bukan diagnosis',
  },
  {
    icon: Bot,
    name: 'UMKM Co-Pilot',
    desc: 'Asisten digital hemat komputasi (compute-aware) untuk membantu UMKM beroperasi lebih cerdas.',
    tag: 'Compute-aware',
  },
];

export default function Impact() {
  return (
    <section id="dampak" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">
          DAMPAK & HILIRISASI
        </p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Dari riset ke ruang kelas, warung, dan layanan publik
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map(({ icon: Icon, name, desc, tag }) => (
            <article
              key={name}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-600 text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                {tag === 'Psychoeducation, bukan diagnosis' ? (
                  <span className="rounded-full bg-ember-soft border border-ember/25 px-3 py-1 text-[11px] font-bold text-ember">
                    {tag}
                  </span>
                ) : (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-semibold text-navy-muted">
                    {tag}
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
