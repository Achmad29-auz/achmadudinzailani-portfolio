import { useEffect, useState } from 'react';
import { Menu, X, Handshake } from 'lucide-react';
import { NAV_ITEMS } from '@/data/content';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls =
    'text-[13px] font-medium text-navy-muted hover:text-brand transition-colors whitespace-nowrap';

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? 'bg-white/90 backdrop-blur border-gray-200 shadow-sm'
          : 'bg-white/70 backdrop-blur border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white text-sm font-extrabold tracking-tight">
              AZ
            </span>
            <span className="hidden sm:block text-sm font-bold text-navy leading-tight">
              Achmad Udin Zailani
              <span className="block text-[11px] font-medium text-navy-muted">
                Telkom University Jakarta
              </span>
            </span>
          </a>

          <nav className="hidden min-[1184px]:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className={linkCls}>
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="ml-1 inline-flex items-center gap-2 rounded-full bg-ember px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-ember-light"
            >
              <Handshake className="h-4 w-4" aria-hidden />
              Ajak Kolaborasi
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            className="max-[1183px]:grid min-[1184px]:hidden h-10 w-10 place-items-center rounded-lg border border-gray-200 text-navy hover:bg-surface-strong"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-[1183px]:block min-[1184px]:hidden border-t border-gray-100 bg-white">
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy hover:bg-surface-strong"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ember px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Handshake className="h-4 w-4" aria-hidden />
              Ajak Kolaborasi
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
