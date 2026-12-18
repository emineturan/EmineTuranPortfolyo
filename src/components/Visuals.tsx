import { useI18n } from '../i18n';
import { useId } from 'react';
import type { Project } from '../data/content';
export function OrbitArt({ hero = false }: { hero?: boolean }) {
  const { t } = useI18n();
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className="orbit-art"
      viewBox="0 0 700 520"
      role="img"
      aria-label={t(
        hero
          ? 'Soyut metalik çekirdek ve yörüngeler'
          : 'Uydu yörüngeleri için kavramsal görsel',
      )}
    >
      <defs>
        <radialGradient
          id={id + 'g'}
          cx="30%"
          cy="25%"
        >
          <stop stopColor="#dceafa" />
          <stop
            offset=".42"
            stopColor="#6e87a5"
          />
          <stop
            offset=".74"
            stopColor="#293c55"
          />
          <stop
            offset="1"
            stopColor="#142337"
          />
        </radialGradient>
        <linearGradient
          id={id + 's'}
          x1="0"
          x2="1"
          y1="0"
          y2="1"
        >
          <stop stopColor="#e2eef8" />
          <stop
            offset=".5"
            stopColor="#466783"
          />
          <stop
            offset="1"
            stopColor="#b6aed8"
          />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="#89aac5"
        strokeWidth=".8"
        opacity=".48"
      >
        <ellipse
          cx="350"
          cy="260"
          rx="250"
          ry="90"
          transform="rotate(-28 350 260)"
        />
        <ellipse
          cx="350"
          cy="260"
          rx="230"
          ry="110"
          transform="rotate(44 350 260)"
        />
        <ellipse
          cx="350"
          cy="260"
          rx="135"
          ry="235"
          transform="rotate(-15 350 260)"
        />
      </g>
      {hero ? (
        <g
          fill="none"
          stroke={'url(#' + id + 's)'}
          strokeWidth="42"
        >
          <ellipse
            cx="350"
            cy="260"
            rx="93"
            ry="125"
            transform="rotate(-35 350 260)"
          />
          <ellipse
            cx="350"
            cy="260"
            rx="105"
            ry="76"
            transform="rotate(45 350 260)"
          />
        </g>
      ) : (
        <>
          <circle
            cx="350"
            cy="260"
            r="119"
            fill={'url(#' + id + 'g)'}
          />
          <g
            stroke="#b9d7e9"
            fill="none"
            opacity=".18"
          >
            <ellipse
              cx="350"
              cy="260"
              rx="119"
              ry="46"
            />
            <ellipse
              cx="350"
              cy="260"
              rx="60"
              ry="119"
            />
            <path d="M232 260h237M350 141v238" />
          </g>
        </>
      )}
      <g fill="#c4e2f7">
        <circle
          cx="160"
          cy="343"
          r="5"
        />
        <circle
          cx="518"
          cy="388"
          r="4"
        />
        <circle
          cx="410"
          cy="57"
          r="3"
        />
      </g>
      <path
        d="M160 343l-50 25h-42M518 388l45 26h48"
        fill="none"
        stroke="#7d98ae"
        strokeWidth=".7"
      />
      <g
        stroke="#6c8094"
        opacity=".25"
      >
        <path d="M30 260h55M615 260h55M350 15v35M350 470v35" />
      </g>
    </svg>
  );
}

function MicroArt() {
  const { t } = useI18n();
  return (
    <svg
      viewBox="0 0 640 470"
      role="img"
      aria-label={t('Kavram: mikroskobik görüntüden sınıflandırmaya')}
    >
      <defs>
        <radialGradient id="cell">
          <stop
            stopColor="#a8bdd1"
            stopOpacity=".75"
          />
          <stop
            offset=".75"
            stopColor="#40586b"
            stopOpacity=".3"
          />
          <stop
            offset="1"
            stopColor="#9cafc8"
            stopOpacity=".5"
          />
        </radialGradient>
      </defs>
      <g
        fill="url(#cell)"
        stroke="#a6b6cb"
        strokeOpacity=".45"
      >
        {[
          [150, 170, 42],
          [300, 230, 62],
          [390, 115, 27],
          [465, 325, 47],
          [195, 340, 28],
          [520, 170, 24],
          [350, 385, 18],
        ].map(([x, y, r], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={r}
            />
            <ellipse
              cx={x + 3}
              cy={y - 4}
              rx={r * 0.35}
              ry={r * 0.48}
              fill="#8f91b2"
            />
            <circle
              cx={x - r * 0.3}
              cy={y + r * 0.2}
              r="4"
            />
          </g>
        ))}
      </g>
      <g
        fill="none"
        stroke="#abcde2"
        strokeWidth="1"
      >
        <path d="M219 148h-18v18M381 148h18v18M201 296v18h18M399 296v18h-18" />
        <path
          d="M420 228h130"
          opacity=".4"
        />
      </g>
      <text
        x="440"
        y="215"
        fill="#a8c9de"
        fontSize="12"
        fontFamily="monospace"
      >
        {t('GÖRÜNTÜ → MODEL')}
      </text>
    </svg>
  );
}

function PlatformArt() {
  const { t } = useI18n();
  return (
    <svg
      viewBox="0 0 640 470"
      role="img"
      aria-label={t('Kavram: arayüz, uygulama ve ilişkisel veri katmanları')}
    >
      <g transform="translate(110 70) skewY(-12)">
        <rect
          x="0"
          y="100"
          width="370"
          height="240"
          rx="12"
          fill="#172130"
          stroke="#526880"
        />
        <rect
          x="25"
          y="60"
          width="370"
          height="240"
          rx="12"
          fill="#1c2b3e"
          stroke="#7590a8"
        />
        <rect
          x="50"
          y="20"
          width="370"
          height="240"
          rx="12"
          fill="#24374b"
          stroke="#a0b9ce"
        />
        <path
          d="M50 65h370"
          stroke="#7c97ad"
        />
        <g fill="#adc9dc">
          <circle
            cx="70"
            cy="42"
            r="3"
          />
          <circle
            cx="82"
            cy="42"
            r="3"
          />
          <circle
            cx="94"
            cy="42"
            r="3"
          />
        </g>
        <g
          fill="#6c879f"
          opacity=".4"
        >
          <rect
            x="75"
            y="90"
            width="85"
            height="145"
          />
          <rect
            x="180"
            y="95"
            width="215"
            height="12"
          />
          <rect
            x="180"
            y="123"
            width="170"
            height="8"
          />
          <rect
            x="180"
            y="158"
            width="215"
            height="34"
          />
          <rect
            x="180"
            y="204"
            width="215"
            height="20"
          />
        </g>
      </g>
    </svg>
  );
}

function FlightArt() {
  const { t } = useI18n();
  return (
    <svg
      viewBox="0 0 640 470"
      role="img"
      aria-label={t('Kavramsal görüntü algılama çalışması')}
    >
      <g
        stroke="#7791aa"
        strokeWidth=".7"
        opacity=".25"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={'M' + i * 80 + ' 0v470M0 ' + i * 60 + 'h640'}
          />
        ))}
      </g>
      <path
        d="M70 340l130-90 72 29 117-103 160 110"
        fill="none"
        stroke="#7189a1"
      />
      <path
        d="M185 204l122-27 32-86 26 6 7 85 124 50-3 16-122-15-40 98-19-3 17-109-129 3z"
        fill="#758fa9"
        stroke="#bfd2e2"
      />
      <path
        d="M172 98v-20h25M480 78h25v20M505 328v20h-25M197 348h-25v-20"
        fill="none"
        stroke="#b3ccdf"
      />
      <text
        x="183"
        y="60"
        fill="#b0c8db"
        fontSize="12"
        fontFamily="monospace"
      >
        {t('GÖRÜNTÜ / ÖN İŞLEME')}
      </text>
    </svg>
  );
}

export function ProjectVisual({
  kind,
  className = '',
}: {
  kind: 'orbit' | 'micro' | 'platform' | 'flight';
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <div className={'project-visual ' + kind + ' ' + className}>
      {kind === 'orbit' ? (
        <OrbitArt />
      ) : kind === 'micro' ? (
        <MicroArt />
      ) : kind === 'platform' ? (
        <PlatformArt />
      ) : (
        <FlightArt />
      )}
      <span className="concept-label">
        {t('KAVRAMSAL GÖRSEL / ÜRÜN EKRANI DEĞİLDİR')}
      </span>
    </div>
  );
}
