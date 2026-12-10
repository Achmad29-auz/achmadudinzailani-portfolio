/* eslint-disable react-refresh/only-export-components -- provider + hook satu modul i18n */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS, type Dict, type Locale } from '@/i18n/translations';

const STORAGE_KEY = 'site.lang';

function detectInitial(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'ms' || saved === 'en') return saved;
  } catch {
    /* abaikan */
  }
  const nav =
    typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : '';
  if (nav.startsWith('en')) return 'en';
  if (nav.startsWith('ms')) return 'ms';
  return 'id';
}

interface LangCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
}

const Ctx = createContext<LangCtx>({
  locale: 'id',
  setLocale: () => {},
  t: TRANSLATIONS.id,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitial);

  useEffect(() => {
    document.documentElement.lang =
      locale === 'ms' ? 'ms' : locale === 'en' ? 'en' : 'id';
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* abaikan */
    }
  }, [locale]);

  const value = useMemo<LangCtx>(
    () => ({ locale, setLocale: setLocaleState, t: TRANSLATIONS[locale] }),
    [locale],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  return useContext(Ctx);
}
