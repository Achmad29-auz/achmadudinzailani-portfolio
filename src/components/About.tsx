import { Brain, Network, BookOpen, Database, Users, Building2, Globe, type LucideIcon } from 'lucide-react';
import { LINKS } from '@/data/content';

const FOCUS = [
  { icon: Database, label: 'Software Engineering' },
  { icon: Network, label: 'Data Mining' },
  { icon: Brain, label: 'Machine Learning' },
  { icon: Users, label: 'Human-Computer Interaction' },
];

type Affiliation = {
  icon: LucideIcon;
  logo?: string;
  name: string;
  desc: string;
  href: string | null;
};

const AFFILIATIONS: Affiliation[] = [
  {
    icon: Building2,
    logo: 'logo-telkom-university-jakarta-icon.png',
    name: 'Telkom University Jakarta',
    desc: 'Dosen S1 Teknologi Informasi',
    href: 'https://jakarta.telkomuniversity.ac.id/',
  },
  {
    icon: Users,
    name: 'KK Insight',
    desc: 'Ketua Kelompok Keahlian — Integrated System Intelligence and Human Oriented Technologies',
    href: LINKS.kkInsight,
  },
  {
    icon: Globe,
    name: 'AILO — Center of Excellence',
    desc: 'Anggota/Tim AI Learning For Optimization, Telkom University',
    href: LINKS.ailo,
  },
  {
    icon: BookOpen,
    name: 'Universiti Malaysia Sabah',
    desc: 'Kolaborasi riset/afiliasi publikasi UMS — Faculty of Computing and Informatics (2025–2026)',
    href: null,
  },
];

export default function About() {
  return (
    <section id="tentang" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-widest text-ember">TENTANG SAYA</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Mengajar, meneliti, dan memastikan teknologi tetap manusiawi
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-base leading-relaxed text-navy-muted">
            <p>
              Saya adalah dosen pada program studi S1 Teknologi Informasi di
              Telkom University Jakarta, dengan pengalaman lebih dari 15 tahun
              dalam pengajaran dan riset di bidang Teknik Informatika dan
              Teknologi Informasi.
            </p>
            <p>
              Fokus riset saya berada di persimpangan{' '}
              <span className="font-semibold text-navy">
                Software Engineering, Data Mining, Machine Learning, dan
                Human-Computer Interaction (HCI)
              </span>
              . Saya percaya teknologi—khususnya kecerdasan buatan—harus dirancang
              bersama manusia, transparansi, dan dapat dipertanggungjawabkan,
              terutama ketika digunakan untuk layanan publik, pendidikan, dan
              kesehatan mental.
            </p>
            <p>
              Saat ini saya menjabat sebagai Ketua Kelompok Keahlian (KK){' '}
              <span className="font-semibold text-navy">Insight</span> —
              Integrated System Intelligence and Human Oriented Technologies —
              serta aktif di ekosistem{' '}
              <span className="font-semibold text-navy">AILO</span> (AI Learning
              For Optimization), Center of Excellence Telkom University. Riset
              terbaru saya berkolaborasi dengan{' '}
              <span className="font-semibold text-navy">
                Universiti Malaysia Sabah (UMS)
              </span>{' '}
              pada publikasi 2025–2026.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {FOCUS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/5 px-3 py-1.5 text-xs font-semibold text-brand"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {AFFILIATIONS.map(({ icon: Icon, logo, name, desc, href }) => {
              const Card = href ? 'a' : 'div';
              return (
                <Card
                  key={name}
                  {...(href
                    ? { href, target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand/30 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    {logo ? (
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10">
                        <img
                          src={`${import.meta.env.BASE_URL}${logo}`}
                          alt={`Logo ${name}`}
                          className="h-7 w-auto object-contain"
                          loading="lazy"
                        />
                      </span>
                    ) : (
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-bold text-navy group-hover:text-brand transition-colors">
                        {name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-navy-muted">
                        {desc}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
