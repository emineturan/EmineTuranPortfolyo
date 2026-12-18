import { socials } from '../data/socials';
import { useI18n } from '../i18n';
export function SocialLinks() {
  const { t } = useI18n();
  return (
    <div className="social-links">
      {socials.linkedin && (
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('LinkedIn profilim')}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.5 8.5h3V21h-3ZM9 8.5h3v1.7c.8-1.3 2-2 3.8-2 3.1 0 4.7 1.8 4.7 5.5V21h-3v-6.7c0-2.2-.7-3.4-2.4-3.4-1.9 0-3.1 1.3-3.1 3.5V21H9Z" />
          </svg>
        </a>
      )}
      {socials.instagram && (
        <a
          href={socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Instagram profilim')}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="5"
            />
            <circle
              cx="12"
              cy="12"
              r="4"
            />
            <circle
              cx="17.5"
              cy="6.5"
              r=".7"
              fill="currentColor"
            />
          </svg>
        </a>
      )}
    </div>
  );
}
