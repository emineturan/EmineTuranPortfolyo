import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import translations from './data/en.json';
import { profile, projects, experience, skills, navigation } from './data/content';
import { certificates } from './data/certificates';
export type Language = 'tr' | 'en';
export type Theme = 'light' | 'dark';
const en = translations as Record<string, string>;
export function translate(text: string, language: Language) {
  return language === 'en' ? (en[text] ?? text) : text;
}
// İngilizce kaydı varsa kullanılır; eksik veya boş alanlar Türkçe içeriği korur.
export function localize<T>(value: T, language: Language): T {
  if (typeof value === 'string') return translate(value, language) as T;
  if (Array.isArray(value)) return value.map((v) => localize(v, language)) as T;
  if (value && typeof value === 'object') {
    const source = value as Record<string, unknown>;
    const override =
      language === 'en' && source.en && typeof source.en === 'object'
        ? (source.en as Record<string, unknown>)
        : {};
    const valid = Object.fromEntries(
      Object.entries(override).filter(
        ([, v]) =>
          v !== undefined &&
          v !== null &&
          !(typeof v === 'string' && !v.trim()) &&
          !(Array.isArray(v) && !v.length),
      ),
    );
    const merged = { ...source, ...valid };
    return Object.fromEntries(
      Object.entries(merged)
        .filter(([k]) => k !== 'en')
        .map(([k, v]) => [k, localize(v, language)]),
    ) as T;
  }
  return value;
}
const base = { profile, projects, experience, skills, navigation, certificates };
function readPreference(key: string) {
  try {
    return typeof window !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function storedLanguage(): Language {
  return readPreference('emine.language') === 'en' ? 'en' : 'tr';
}

function storedTheme(): Theme {
  if (typeof document !== 'undefined') {
    const v = document.documentElement.dataset.theme;
    if (v === 'dark' || v === 'light') return v;
  }
  const v = readPreference('emine.theme');
  if (v === 'dark' || v === 'light') return v;
  return typeof matchMedia !== 'undefined' &&
    matchMedia('(prefers-color-scheme:dark)').matches
    ? 'dark'
    : 'light';
}
interface Settings {
  language: Language;
  theme: Theme;
  t: (text: string) => string;
  content: typeof base;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
}
const Context = createContext<Settings>({
  language: 'tr',
  theme: 'light',
  t: (s) => s,
  content: base,
  setLanguage: () => {},
  setTheme: () => {},
});
export function PreferencesProvider({
  children,
  initialLanguage,
  initialTheme,
}: {
  children: ReactNode;
  initialLanguage?: Language;
  initialTheme?: Theme;
}) {
  const [language, setLang] = useState<Language>(
    () => initialLanguage ?? storedLanguage(),
  );
  const [theme, setMode] = useState<Theme>(() => initialTheme ?? storedTheme());
  const explicit = useRef(!!readPreference('emine.theme'));
  const content = useMemo(() => localize(base, language), [language]);
  const setLanguage = (lang: Language) => {
    try {
      localStorage.setItem('emine.language', lang);
    } catch {}
    setLang(lang);
  };
  const setTheme = (mode: Theme) => {
    explicit.current = true;
    try {
      localStorage.setItem('emine.theme', mode);
    } catch {}
    document.documentElement.dataset.theme = mode;
    setMode(mode);
  };
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#191e29' : '#f6f4ef');
    document
      .querySelector<HTMLLinkElement>('link[rel="icon"]')
      ?.setAttribute(
        'href',
        theme === 'dark' ? '/favicon-dark.svg' : '/favicon-light.svg',
      );
  }, [language, theme]);
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme:dark)');
    const changed = () => {
      if (!explicit.current) setMode(query.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', changed);
    return () => query.removeEventListener('change', changed);
  }, []);
  return (
    <Context.Provider
      value={{
        language,
        theme,
        t: (text) => translate(text, language),
        content,
        setLanguage,
        setTheme,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export const useI18n = () => useContext(Context);
