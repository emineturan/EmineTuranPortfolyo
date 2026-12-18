import { useI18n } from '../i18n';
import { useState } from 'react';
import { projects, projectGroup, type Project } from '../data/content';
import { Arrow } from './Layout';
import { ProjectMedia } from './ProjectMedia';
export const categories = ['Tümü', ...new Set(projects.map(projectGroup))];
export function filteredProjects(category: string) {
  return category === 'Tümü'
    ? projects
    : projects.filter((project) => projectGroup(project) === category);
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const { t } = useI18n();
  const href = '/projeler/' + project.slug + '/';
  return (
    <article className="project-link project-tile index-project">
      <div className="tile-top">
        <span className="eyebrow">
          {String(index + 1).padStart(2, '0')} / {project.label}
        </span>
        <a
          href={href}
          aria-label={project.title + ' — ' + t('projesini incele')}
          className="tile-detail-link"
        >
          <Arrow diagonal />
        </a>
      </div>
      <ProjectMedia project={project} />
      <div className="tile-copy">
        <span className="category">{project.category}</span>
        <h3>
          <a href={href}>{project.title}</a>
        </h3>
        <p>{project.summary}</p>
        <a
          href={href}
          className="project-cta"
        >
          {t('Projeyi incele')}
          <Arrow diagonal />
        </a>
      </div>
    </article>
  );
}

export function ProjectIndex({ initialCategory = 'Tümü' }: { initialCategory?: string }) {
  const { t } = useI18n();
  const [category, setCategory] = useState(initialCategory);
  const slugs = new Set(filteredProjects(category).map((project) => project.slug));
  const localized = useI18n().content.projects;
  const shown = localized.filter((project) => slugs.has(project.slug));
  return (
    <section className="section project-index">
      <a
        className="back-link"
        href="/"
      >
        {t('← Ana sayfa')}
      </a>
      <div className="index-intro">
        <div>
          <p className="eyebrow">
            {t('PROJE ARŞİVİ /')} {String(projects.length).padStart(2, '0')}{' '}
            {t('ÇALIŞMA')}
          </p>
          <h1>
            {t('Fikirlerin')}
            <br />
            <span>{t('çalışan hâli.')}</span>
          </h1>
        </div>
        <p>
          {t(
            'Yapay zekâ, görüntü işleme, web ve simülasyon. Her çalışmada problem, kişisel katkım ve ortaya çıkan sistem.',
          )}
        </p>
      </div>
      <div
        className="project-filters"
        role="group"
        aria-label={t('Projeleri kategoriye göre filtrele')}
      >
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {t(c)}
            <span>{filteredProjects(c).length}</span>
          </button>
        ))}
      </div>
      <p
        className="filter-count"
        role="status"
        aria-live="polite"
      >
        {shown.length} {t('çalışma /')} {t(category)}
      </p>
      <div className="all-project-grid">
        {shown.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={projects.findIndex((base) => base.slug === project.slug)}
          />
        ))}
      </div>
    </section>
  );
}
