import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Home } from './components/Home';
import { Header, Contact, Footer } from './components/Layout';
import { ProjectPage } from './components/ProjectPage';
import { PreferencesProvider, useI18n } from './i18n';
import { ProjectIndex } from './components/Projects';
import './style.css';
import './media.css';
import './theme.css';
import './theme-dark.css';
import './enhancements.css';
const path = location.pathname.replace(/\/$/, '');
function App() {
  const {
    t,
    language,
    content: { projects },
  } = useI18n();
  const project = projects.find((p) => path === '/projeler/' + p.slug);
  const isIndex = path === '/projeler';
  const missing = path !== '' && !project && !isIndex;
  useEffect(() => {
    document.title = project
      ? project.title + ' — Emine Turan'
      : isIndex
        ? t('Tüm Projeler — Emine Turan')
        : language === 'en'
          ? 'Emine Turan — Software Engineer'
          : 'Emine Turan — Yazılım Mühendisi';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        project?.summary ??
          (language === 'en'
            ? 'Emine Turan’s software engineering portfolio: AI, simulation, computer vision, and web projects.'
            : 'Emine Turan’ın yazılım mühendisliği portfolyosu: yapay zekâ, simülasyon, görüntü işleme ve web projeleri.'),
      );
  }, [project, isIndex, language, t]);
  return (
    <>
      <div id="top" />
      <Header />
      <main id="main">
        {missing ? (
          <section className="section not-found">
            <p className="eyebrow">{t('404 / SAYFA BULUNAMADI')}</p>
            <h1>
              {t('Yolu yeniden')}
              <br />
              {t('bulalım.')}
            </h1>
            <a
              className="button primary"
              href="/"
            >
              {t('Ana sayfaya dön →')}
            </a>
          </section>
        ) : project ? (
          <ProjectPage project={project} />
        ) : isIndex ? (
          <ProjectIndex />
        ) : (
          <Home />
        )}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </React.StrictMode>,
);
