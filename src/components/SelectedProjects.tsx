import { useI18n } from '../i18n';
import { selectedSlugs, type Project } from '../data/content';
import { Arrow, SectionTitle } from './Layout';
import { ProjectMedia } from './ProjectMedia';
import { ProjectCard } from './Projects';

function FeaturedProject({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <article className="featured-project project-link featured-real">
      <ProjectMedia project={project} />
      <div className="featured-copy">
        <span className="eyebrow">01 / {project.label}</span>
        <h3>
          <a href={'/projeler/' + project.slug + '/'}>{project.title}.</a>
        </h3>
        <p>{project.summary}</p>
        <div className="tags">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <a
          href={'/projeler/' + project.slug + '/'}
          className="project-cta"
        >
          {t('Çalışmayı incele')}
          <Arrow diagonal />
        </a>
      </div>
    </article>
  );
}

export function SelectedProjects() {
  const {
    t,
    content: { projects },
  } = useI18n();
  // Ana sayfadaki sıra, veri dosyasındaki selectedSlugs listesiyle belirlenir.
  const featuredProject = projects.find((project) => project.slug === selectedSlugs[0]);
  return (
    <section
      id="projeler"
      tabIndex={-1}
      className="section projects"
    >
      <SectionTitle
        number="03"
        label="SEÇİLMİŞ ÇALIŞMALAR"
        title="Fikirden sisteme."
        description="Gerçek arayüzler, somut problemler ve her çalışmanın arkasındaki mühendislik."
      />
      {featuredProject && <FeaturedProject project={featuredProject} />}
      <div className="project-pair">
        {selectedSlugs.slice(1).map((slug, i) => (
          <ProjectCard
            key={slug}
            project={projects.find((p) => p.slug === slug)!}
            index={i + 1}
          />
        ))}
      </div>
      <div className="projects-bottom">
        <p>{t('Her projenin farklı bir hikâyesi var.')}</p>
        <a
          className="button secondary"
          href="/projeler/"
        >
          {t('Tüm projeleri keşfet')}
          <span>{String(projects.length).padStart(2, '0')}</span>
          <Arrow />
        </a>
      </div>
    </section>
  );
}
