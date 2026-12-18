import { useI18n } from '../i18n';
import { PhotoGallery } from './PhotoGallery';
import { TeknofestGallery } from './TeknofestGallery';
import { MediaFrame } from './MediaFrame';
import type { CSSProperties } from 'react';
import type { Project } from '../data/content';
import { ProjectVisual } from './Visuals';
export function ProjectMedia({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const { t } = useI18n();
  if (project.photoGroups?.length)
    return (
      <TeknofestGallery
        groups={project.photoGroups}
        compact={!detail}
      />
    );
  if (project.photos?.length)
    return (
      <PhotoGallery
        photos={project.photos}
        label={project.label}
        compact={!detail}
      />
    );
  if (project.image)
    return (
      <figure
        className={
          'project-media ' + (detail ? 'detail-media' : '') + ' media-' + project.slug
        }
        style={
          {
            '--media-native-width': project.image.width
              ? project.image.width + 'px'
              : '100%',
          } as CSSProperties
        }
      >
        <MediaFrame
          image={project.image}
          compact={!detail}
        />
        {detail ? (
          <figcaption>
            {project.image.caption}{' '}
            <a
              href={project.image.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('Tam boyutta aç ↗')}
            </a>
          </figcaption>
        ) : (
          <figcaption>
            {t(
              project.visual === 'fog'
                ? 'RGB TABANLI PROTOTİP / RADAR VE LIDAR KULLANILMADI'
                : 'GERÇEK UYGULAMA EKRANI / BELGEDEN',
            )}
          </figcaption>
        )}
        {detail && project.imageNote && <p className="image-note">{project.imageNote}</p>}
      </figure>
    );
  if (project.visual === 'web')
    return (
      <div className="pending-visual">
        <span>{t('WEB / RİZE')}</span>
        <strong>
          {t('Umut')}
          <br />
          {t('Kreş')}
          <span>↗</span>
        </strong>
        <p>{t('Gerçek site görüntüsü bekleniyor.')}</p>
      </div>
    );
  return (
    <ProjectVisual kind={project.visual as 'orbit' | 'micro' | 'platform' | 'flight'} />
  );
}
