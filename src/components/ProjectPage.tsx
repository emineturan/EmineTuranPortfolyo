import { useI18n } from '../i18n';
import { type Project } from '../data/content';
import { MediaFrame } from './MediaFrame';
import { ProjectMedia } from './ProjectMedia';
import { Arrow } from './Layout';
export function ProjectPage({ project }: { project: Project }) {
  const {
    t,
    content: { projects },
  } = useI18n();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <section className="project-detail-header section">
        <a
          className="back-link"
          href="/projeler/"
        >
          {t('← Tüm projeler')}
        </a>
        <p className="eyebrow">
          {project.label} / {project.category}
        </p>
        <h1>{project.title}</h1>
        {project.fullTitle && <p className="academic-title">{project.fullTitle}</p>}
        <p className="detail-summary">{project.summary}</p>
        <div className="detail-meta">
          <div>
            <span>{t('BAĞLAM')}</span>
            <p>{project.year}</p>
          </div>
          <div>
            <span>{t('TEKNOLOJİ & YAKLAŞIM')}</span>
            <p>{project.tech.join(' · ')}</p>
          </div>
        </div>
      </section>
      <div className="detail-visual section">
        <ProjectMedia
          project={project}
          detail
        />
      </div>
      <section className="case-study section">
        <aside>
          <span className="eyebrow">{t('PROJE İNCELEMESİ')}</span>
          <a href="#problem">{t('01 / Problem')}</a>
          <a href="#katki">{t('02 / Katkım')}</a>
          <a href="#yaklasim">{t('03 / Yaklaşım')}</a>
          <a href="#sonuc">{t('04 / Sonuç & durum')}</a>
        </aside>
        <div className="case-content">
          <article id="problem">
            <span className="eyebrow">{t('01 / BAŞLANGIÇ NOKTASI')}</span>
            <h2>{t('Hangi problem?')}</h2>
            <p>{project.problem}</p>
          </article>
          <article id="katki">
            <span className="eyebrow">{t('02 / KİŞİSEL SORUMLULUK')}</span>
            <h2>{t('Benim katkım.')}</h2>
            <p>{project.contribution}</p>
          </article>
          <article id="yaklasim">
            <span className="eyebrow">{t('03 / TEKNİK YAKLAŞIM')}</span>
            <h2>{t('Sistem nasıl kuruldu?')}</h2>
            <p>{project.approach}</p>
            <ol className="approach-steps">
              {project.steps.map((s, i) => (
                <li key={s}>
                  <span>0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="tags">
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
          <article id="sonuc">
            <span className="eyebrow">{t('04 / ÇIKTI & MEVCUT DURUM')}</span>
            <h2>{t('Ortaya ne çıktı?')}</h2>
            <p>{project.result}</p>
            {project.metrics && (
              <div className="reported-metrics">
                <span>{t('RAPORDA BELİRTİLEN IMDB TEST SONUÇLARI')}</span>
                <dl>
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div className="status-note">
              <span>{t('PROJENİN DURUMU')}</span>
              <p>{project.status}</p>
            </div>
          </article>
          {project.gallery && (
            <section
              className="project-gallery"
              aria-label={t('Gerçek proje görselleri')}
            >
              <p className="eyebrow">{t('BELGELENMİŞ GÖRSELLER')}</p>
              <h2>{t('Çalışmanın içinden.')}</h2>
              {project.gallery.map((g) => (
                <figure key={g.src}>
                  <a
                    href={g.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={g.alt + ' ' + t('— tam boyutta aç')}
                  >
                    <MediaFrame image={g} />
                  </a>
                  <figcaption>
                    {g.caption}{' '}
                    <a
                      href={g.src}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('Tam boyutta aç ↗')}
                    </a>
                  </figcaption>
                </figure>
              ))}
            </section>
          )}
        </div>
      </section>
      <section className="next-project section">
        <span className="eyebrow">{t('BİR SONRAKİ ÇALIŞMA')}</span>
        <a href={'/projeler/' + next.slug + '/'}>
          {next.title}
          <Arrow diagonal />
        </a>
      </section>
    </>
  );
}
