import { useI18n } from '../i18n';
export function Monogram() {
  return (
    <svg
      viewBox="0 0 96 72"
      aria-hidden="true"
      className="monogram"
    >
      <path
        fill="currentColor"
        d="M12 10H84L80 18H65V60H57V18H20V30H43V38H20V52H43V60H12Z"
      />
    </svg>
  );
}

export function Brand() {
  const { t } = useI18n();
  return (
    <a
      href="/#top"
      className="brand monogram-brand"
      aria-label={t('Emine Turan — Ana sayfa')}
    >
      <Monogram />
    </a>
  );
}
