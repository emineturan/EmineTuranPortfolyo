import { useI18n } from '../i18n';
export function PreferenceControls() {
  const { t, language, theme, setLanguage, setTheme } = useI18n();
  return (
    <div className="preference-controls">
      <div
        className="language-control"
        role="group"
        aria-label={t('Dil seçimi')}
      >
        <button
          type="button"
          lang="tr"
          aria-label={t('Türkçe seç')}
          aria-pressed={language === 'tr'}
          onClick={() => setLanguage('tr')}
        >
          TR
        </button>
        <button
          type="button"
          lang="en"
          aria-label={t('İngilizce seç')}
          aria-pressed={language === 'en'}
          onClick={() => setLanguage('en')}
        >
          EN
        </button>
      </div>
      <button
        className="theme-control"
        type="button"
        aria-label={t(theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç')}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          {theme === 'light' ? (
            <path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z" />
          ) : (
            <>
              <circle
                cx="12"
                cy="12"
                r="4"
              />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
