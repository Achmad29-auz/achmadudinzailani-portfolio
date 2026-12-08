import { ArrowDownRight, Mail } from 'lucide-react';
import { ScholarIcon } from './BrandIcons';
import { LINKS } from '@/data/content';

const BADGES = [
  'Human-Centered AI',
  'SAFE AI',
  'RAG for Public Service',
  'AI for Wellbeing',
  'Hilirisasi & UMKM',
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF1F2] via-surface to-surface"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-ember/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <img
              src={`${import.meta.env.BASE_URL}logo-telkom-university-jakarta.png`}
              alt="Logo Telkom University Kampus Jakarta"
              className="h-12 w-auto sm:h-14"
              width={1200}
              height={493}
              loading="eager"
            />

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3.5 py-1.5 text-[11px] font-bold tracking-widest text-brand">
              HUMAN-CENTERED AI &bull; TELKOM UNIVERSITY JAKARTA
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
              Membangun AI yang{' '}
              <span className="text-brand">memahami manusia</span>, bukan
              menggantikan manusia.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-muted sm:text-lg">
              Saya <span className="font-semibold text-navy">Achmad Udin Zailani</span>,
              dosen Telkom University Jakarta dan Ketua KK Insight. Riset saya
              berfokus pada Human-Centered AI, HCI, Machine Learning, dan
              Software Engineering untuk layanan publik, pendidikan, dan
              kesehatan mental&mdash;dengan kolaborasi riset Universiti Malaysia
              Sabah.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#riset"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
              >
                Lihat Riset
                <ArrowDownRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={LINKS.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:bg-brand/5"
              >
                <ScholarIcon className="h-4 w-4" aria-hidden />
                Google Scholar
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-navy-muted transition hover:bg-gray-100"
              >
                <Mail className="h-4 w-4" aria-hidden />
                Hubungi
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="rounded-full bg-gray-100 border border-gray-200 px-3 py-1.5 text-xs font-semibold text-navy-muted"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xs lg:max-w-sm">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand/10 via-transparent to-ember/10" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gray-100 bg-surface-strong shadow-xl">
              <img
                src={`${import.meta.env.BASE_URL}achmad-udin-zailani.jpg`}
                alt="Foto Achmad Udin Zailani"
                className="h-full w-full object-cover object-[50%_18%]"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-5 pb-5 pt-16">
                <p className="text-sm font-semibold text-white">Achmad Udin Zailani, S.Kom., M.Kom.</p>
                <p className="mt-1 text-xs text-white/85">Ketua KK Insight &middot; Dosen S1 Teknologi Informasi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
