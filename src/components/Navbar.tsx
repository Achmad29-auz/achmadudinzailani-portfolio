import { useEffect, useRef, useState } from 'react';
import { Menu, X, Handshake, Globe, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '@/data/content';
import { useLang } from '@/i18n/LanguageContext';
import { LOCALE_OPTIONS, type Locale } from '@/i18n/translations';

function LanguageSelect({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useLang();
  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-navy-muted" aria-hidden />
      <span className="sr-only">{t.nav.language}</span>
      <select
        aria-label={t.nav.language}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="cursor-pointer appearance-none rounded-full border border-gray-200 bg-white py-1.5 pl-8 pr-6 text-xs font-bold text-navy transition hover:border-brand/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        {LOCALE_OPTIONS.map((o) => (
          <option key={o.code} value={o.code}>
            {compact ? o.code.toUpperCase() : o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2 text-[9px] text-navy-muted" aria-hidden>
        ▾
      </span>
    </label>
  );
}

const PRIMARY_KEYS = ['tentang', 'riset', 'roadmap', 'publikasi', 'pengajaran', 'youtube'] as const;
const MORE_KEYS = ['lab', 'pembimbingan', 'dampak', 'wef', 'agen'] as const;

export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);
  const moreBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        moreBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const linkCls =
    'relative px-3 py-2 text-[13.5px] font-medium text-navy-muted transition-colors hover:text-brand-800 whitespace-nowrap after:absolute after:inset-x-3 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-md';

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled
          ? 'bg-white/92 backdrop-blur border-gold/60 shadow-sm'
          : 'bg-white/70 backdrop-blur border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-lg">
            <img
              src={`${import.meta.env.BASE_URL}logo-telkom-university-jakarta-icon.png`}
              alt="Ikon Telkom University"
              className="h-9 w-9 object-contain"
              width={72}
              height={72}
            />
            <span className="hidden sm:block text-sm font-bold text-navy leading-tight">
              Achmad Udin Zailani
              <span className="block text-[11px] font-medium text-navy-muted">
                Telkom University Jakarta
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {NAV_ITEMS.filter((item) => (PRIMARY_KEYS as readonly string[]).includes(item.key)).map((item) => (
              <a key={item.href} href={item.href} className={linkCls}>
                {t.nav[item.key]}
              </a>
            ))}
            <div className="relative" ref={moreRef}>
              <button
                ref={moreBtnRef}
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                className={`${linkCls} inline-flex items-center gap-1`}
              >
                {t.nav.more}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>
              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+10px)] w-56 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"
                >
                  {NAV_ITEMS.filter((item) => (MORE_KEYS as readonly string[]).includes(item.key)).map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy transition hover:bg-brand/5 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                    >
                      {t.nav[item.key]}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <LanguageSelect compact className="ml-2 shrink-0" />
            <a
              href="#kontak"
              className="ml-1.5 inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-brand-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <Handshake className="h-4 w-4" aria-hidden />
              {t.nav.cta}
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSelect />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-lg border border-gray-200 text-navy hover:bg-surface-strong"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <nav className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy hover:bg-surface-strong"
              >
                {t.nav[item.key]}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Handshake className="h-4 w-4" aria-hidden />
              {t.nav.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

