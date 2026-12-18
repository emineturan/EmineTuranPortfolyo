import { lazy, Suspense } from 'react';
import { useI18n } from '../i18n';
import { Arrow } from './Layout';
import { CodeArt } from './CodeArt';

// 3D sahne sonradan yüklenir; yükleme sırasında statik çizim görünür.
const Scene = lazy(() => import('./Scene'));

export function AboutHero() {
  const {
    t,
    content: { profile },
  } = useI18n();
  return (
    <section
      id="hakkimda"
      tabIndex={-1}
      className="hero about-hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          {t('01 / HAKKIMDA')}
        </p>
        <p className="hero-role">{t('YAZILIM MÜHENDİSİ')}</p>
        <h1 id="hero-title">
          {t('Emine')}
          <br />
          <span>{t('Turan.')}</span>
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <p className="hero-bio">{profile.bio}</p>
        <div className="hero-actions">
          <a
            className="button primary"
            href="#deneyim"
          >
            {t('Deneyimlerim')}
            <Arrow />
          </a>
          <a
            className="text-link"
            href="#projeler"
          >
            {t('Projelerimi keşfet')}
            <Arrow diagonal />
          </a>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="scene">
            <CodeArt />
          </div>
        }
      >
        <Scene />
      </Suspense>
    </section>
  );
}
