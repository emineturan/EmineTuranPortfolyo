import { useI18n } from '../i18n';
import { CodeArtDark } from './CodeArtDark';
export function CodeArtLight() {
  const { t } = useI18n();
  return (
    <svg
      className="code-art"
      viewBox="0 0 720 540"
      role="img"
      aria-label={t('Katmanlı kod panellerinden oluşan yazılım çalışma alanı')}
    >
      <defs>
        <linearGradient
          id="code-edge"
          x2="1"
          y2="1"
        >
          <stop stopColor="#c6cedc" />
          <stop
            offset=".45"
            stopColor="#a6b4cb"
          />
          <stop
            offset="1"
            stopColor="#c0cbdc"
          />
        </linearGradient>
        <linearGradient
          id="code-face"
          x2="0.8"
          y2="1"
        >
          <stop stopColor="#f5f7f9" />
          <stop
            offset="1"
            stopColor="#fdfdfb"
          />
        </linearGradient>
      </defs>
      <g transform="translate(155 68) rotate(-5 210 190) skewY(7)">
        <rect
          x="50"
          y="24"
          width="420"
          height="345"
          rx="14"
          fill="#e1e6ee"
          stroke="#a5b2c9"
          strokeOpacity=".6"
        />
        <rect
          x="25"
          y="12"
          width="420"
          height="345"
          rx="14"
          fill="#e9edf3"
          stroke="#aab7cd"
          strokeOpacity=".7"
        />
        <rect
          width="420"
          height="345"
          rx="14"
          fill="url(#code-edge)"
        />
        <rect
          x="2"
          y="2"
          width="416"
          height="339"
          rx="12"
          fill="url(#code-face)"
        />
        <path
          d="M2 51h416"
          stroke="#a0b0ca"
          strokeOpacity=".3"
        />
        <circle
          cx="23"
          cy="27"
          r="4"
          fill="#a8815e"
        />
        <circle
          cx="38"
          cy="27"
          r="4"
          fill="#797aa3"
        />
        <circle
          cx="53"
          cy="27"
          r="4"
          fill="#797aa3"
        />
        <text
          x="80"
          y="31"
          fill="#4d5f7c"
          fontSize="11"
          fontFamily="monospace"
        >
          build.ts
        </text>
        <g
          fontFamily="monospace"
          fontSize="14"
        >
          <g fill="#78869b">
            <text
              x="18"
              y="94"
            >
              01
            </text>
            <text
              x="18"
              y="124"
            >
              02
            </text>
            <text
              x="18"
              y="154"
            >
              03
            </text>
            <text
              x="18"
              y="184"
            >
              04
            </text>
            <text
              x="18"
              y="214"
            >
              05
            </text>
            <text
              x="18"
              y="244"
            >
              06
            </text>
            <text
              x="18"
              y="274"
            >
              07
            </text>
          </g>
          <text
            x="54"
            y="94"
            fill="#596d87"
          >
            // From an idea to a system.
          </text>
          <text
            x="54"
            y="124"
            fill="#665787"
          >
            type Idea = &#123; name: string &#125;;
          </text>
          <text
            x="54"
            y="184"
            fill="#345c95"
          >
            const build = (idea: Idea) =&gt; (&#123;
          </text>
          <text
            x="74"
            y="214"
            fill="#364759"
          >
            ...idea,
          </text>
          <text
            x="74"
            y="244"
            fill="#896246"
          >
            state: 'in progress'
          </text>
          <text
            x="54"
            y="274"
            fill="#345c95"
          >
            &#125;);
          </text>
        </g>
        <path
          d="M18 310h384"
          stroke="#8b9cb6"
          strokeOpacity=".2"
        />
        <text
          x="20"
          y="330"
          fill="#5f7393"
          fontSize="9"
          fontFamily="monospace"
        >
          {t('TYPESCRIPT / ÖRNEK KOD')}
        </text>
      </g>
      <g transform="translate(60 322) rotate(-8)">
        <rect
          width="220"
          height="102"
          rx="9"
          fill="#f4f7fb"
          stroke="#9dacbf"
          strokeOpacity=".7"
        />
        <text
          x="22"
          y="30"
          fill="#a8815e"
          fontSize="10"
          fontFamily="monospace"
        >
          PIPELINE
        </text>
        <text
          x="22"
          y="55"
          fill="#465c7d"
          fontSize="12"
          fontFamily="monospace"
        >
          input → model → output
        </text>
        <path
          d="M22 78h166"
          stroke="#6c8ec1"
        />
      </g>
      <g
        fill="none"
        stroke="#748ebb"
        opacity=".45"
      >
        <path d="M270 420l85 40h120" />
        <circle
          cx="480"
          cy="460"
          r="4"
        />
        <path d="M525 75h55l40 45" />
      </g>
    </svg>
  );
}

export function CodeArt() {
  const { theme } = useI18n();
  return theme === 'dark' ? <CodeArtDark /> : <CodeArtLight />;
}
