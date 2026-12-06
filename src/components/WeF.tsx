import { Compass, Brain, Link2, RefreshCw, Building2 } from 'lucide-react';

const AGENDA = [
  {
    icon: Brain,
    title: 'AI-integrated curriculum',
    desc: 'Kurikulum yang memadukan AI ke dalam proses belajar, bukan sekadar menambah mata kuliah AI.',
  },
  {
    icon: Compass,
    title: 'FR-OBE',
    desc: 'Outcome-based education yang memvalidasi kompetensi nyata, bukan hanya capaian administratif.',
  },
  {
    icon: Link2,
    title: 'Employability berbasis skill',
    desc: 'Graduate Skills Passport: bukti keterampilan lulusan yang portabel dan terverifikasi.',
  },
  {
    icon: RefreshCw,
    title: 'Lifelong learning & reskilling',
    desc: 'Kampus sebagai rumah belajar ulang sepanjang karier, bukan hanya sekali di awal.',
  },
  {
    icon: Building2,
    title: 'Transformasi dosen & tata kelola',
    desc: 'Dosen yang siap era AI dan tata kelola yang menjamin kualitas serta akuntabilitas.',
  },
];

const DIMENSIONS = [
  { title: 'Knowledge & Skills', desc: 'Penguasaan pengetahuan dan keterampilan teknis yang relevan.' },
  { title: 'Human-AI Collaboration', desc: 'Kemampuan bekerja bersama AI secara efektif dan etis.' },
  { title: 'Independent Human Competence', desc: 'Kompetensi manusia yang berdiri sendiri, tanpa bergantung penuh pada AI.' },
];

export default function WeF() {
  return (
    <section id="wef" className="py-20 sm:py-24 bg-navy text-white relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-ember/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember-light">
          THOUGHT LEADERSHIP
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
          Menyiapkan Lulusan yang Relevan di Era AI{' '}
          <span className="text-white/50">
            (WEF Future of Jobs 2027 → Tel-U)
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
          Catatan Tel-U bukan sekadar menjadi kampus yang{' '}
          <em>AI-enabled</em>, tapi penjamin validitas kompetensi lulusan.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AGENDA.slice(0, 3).map(({ icon: Icon, title, desc }) => (
            <AgendaCard key={title} icon={Icon} title={title} desc={desc} />
          ))}
          {AGENDA.slice(3).map(({ icon: Icon, title, desc }) => (
            <AgendaCard key={title} icon={Icon} title={title} desc={desc} />
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
          <h3 className="text-sm font-bold uppercase tracking-widest text-ember-light">
            FR-OBE: 3 Dimensi Kompetensi
          </h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {DIMENSIONS.map((d, i) => (
              <div key={d.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember/20 text-ember-light text-sm font-extrabold">
                  {i + 1}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white">{d.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">
                    {d.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AgendaCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Brain;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ember/20 text-ember-light">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{desc}</p>
    </div>
  );
}
