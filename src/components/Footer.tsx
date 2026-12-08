import { LINKS } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-ember text-white text-sm font-extrabold">
                AZ
              </span>
              <p className="text-sm font-bold">
                Achmad Udin Zailani, S.Kom., M.Kom.
              </p>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/60">
              Dosen S1 Teknologi Informasi & Ketua KK Insight · Telkom
              University Jakarta · Anggota/Tim AILO, Center of Excellence ·
              Kolaborasi riset Universiti Malaysia Sabah.
            </p>
            <a
              href="https://jakarta.telkomuniversity.ac.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block opacity-90 transition-opacity hover:opacity-100"
            >
              <img
                src={`${import.meta.env.BASE_URL}logo-telkom-university-jakarta-white.png`}
                alt="Telkom University Kampus Jakarta"
                className="h-9 w-auto"
                width={1200}
                height={493}
                loading="lazy"
              />
            </a>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <a
              href={`mailto:${LINKS.email}`}
              className="text-white/70 hover:text-white transition-colors"
            >
              {LINKS.email}
            </a>
            <a
              href={LINKS.kkInsight}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              KK Insight
            </a>
            <a
              href={LINKS.ailo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              AILO — Center of Excellence
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Achmad Udin Zailani. Hak cipta dilindungi.</p>
          <p>Data publik tervalidasi (Scholar/AILO/DOI).</p>
        </div>
      </div>
    </footer>
  );
}
