import { useI18n } from '../i18n';
import { useState, type CSSProperties } from 'react';
import type { ProjectImage } from '../data/content';
export function mediaRatio(image: ProjectImage, compact = false) {
  const ratio =
    (compact ? image.layout?.cardRatio : undefined) ??
    image.layout?.ratio ??
    (image.width && image.height ? image.width / image.height : 4 / 3);
  return Number.isFinite(ratio) && ratio > 0 ? ratio : 4 / 3;
}

export function MediaFrame({
  image,
  compact = false,
  sizes,
}: {
  image: ProjectImage;
  compact?: boolean;
  sizes?: string;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const style = {
    '--media-ratio': mediaRatio(image, compact),
    '--media-fit': image.layout?.fit ?? 'contain',
    '--media-position': image.layout?.position ?? 'center',
    '--media-native-width': image.width ? image.width + 'px' : '100%',
  } as CSSProperties;
  return (
    <div
      className="media-frame"
      style={style}
    >
      {failed ? (
        <div
          className="media-error"
          role="status"
        >
          <span>{t('Görsel yüklenemedi.')}</span>
          <small>{image.alt}</small>
        </div>
      ) : (
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes ?? '(max-width: 760px) calc(100vw - 48px), 70vw'}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
