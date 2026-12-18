import { useI18n } from '../i18n';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import type { ProjectImage } from '../data/content';
import { MediaFrame, mediaRatio } from './MediaFrame';
export function galleryTarget(
  current: number,
  command: 'next' | 'previous' | 'first' | 'last',
  count: number,
) {
  return Math.max(
    0,
    Math.min(
      count - 1,
      command === 'first'
        ? 0
        : command === 'last'
          ? count - 1
          : current + (command === 'next' ? 1 : -1),
    ),
  );
}

export function PhotoGallery({
  photos,
  label,
  compact = false,
  ratio,
  cardRatio,
}: {
  photos: ProjectImage[];
  label: string;
  compact?: boolean;
  ratio?: number;
  cardRatio?: number;
}) {
  const { t } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  const id = useId();
  const many = photos.length > 1;
  const go = (command: 'next' | 'previous' | 'first' | 'last') => {
    const el = track.current;
    if (!el) return;
    const next = galleryTarget(indexRef.current, command, photos.length);
    indexRef.current = next;
    setIndex(next);
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    indexRef.current = Math.min(indexRef.current, Math.max(0, photos.length - 1));
    setIndex(indexRef.current);
    const change = () => {
      if (!el.clientWidth) return;
      const next = Math.max(
        0,
        Math.min(photos.length - 1, Math.round(el.scrollLeft / el.clientWidth)),
      );
      indexRef.current = next;
      setIndex(next);
    };
    const resize = new ResizeObserver(() => {
      el.scrollTo({ left: indexRef.current * el.clientWidth, behavior: 'instant' });
    });
    resize.observe(el);
    el.addEventListener('scroll', change, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener('scroll', change);
    };
  }, [photos.length]);
  const keyboard = (e: KeyboardEvent) => {
    if (!many) return;
    const command =
      e.key === 'ArrowRight'
        ? 'next'
        : e.key === 'ArrowLeft'
          ? 'previous'
          : e.key === 'Home'
            ? 'first'
            : e.key === 'End'
              ? 'last'
              : null;
    if (command) {
      e.preventDefault();
      go(command);
    }
  };
  if (!photos.length) return null;
  const frameRatio =
    (compact ? cardRatio : undefined) ?? ratio ?? mediaRatio(photos[0], compact);
  const nativeWidth = photos.every((p) => p.width)
    ? Math.max(...photos.map((p) => p.width!)) + 'px'
    : '100%';
  const style = {
    '--gallery-ratio': frameRatio,
    '--gallery-native-width': nativeWidth,
  } as CSSProperties;
  return (
    <section
      className="photo-gallery"
      style={style}
      aria-label={label + ' ' + t('fotoğraf galerisi')}
      aria-roledescription={t('galeri')}
      onKeyDown={keyboard}
    >
      <div
        id={id}
        ref={track}
        className="gallery-track"
        tabIndex={many ? 0 : undefined}
        aria-label={t(
          many
            ? 'Fotoğraflar; sağ ve sol ok tuşlarıyla veya dokunarak kaydır'
            : 'Proje fotoğrafı',
        )}
      >
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className="gallery-slide"
            role="group"
            aria-roledescription={t('fotoğraf')}
            aria-label={`${i + 1} / ${photos.length}`}
          >
            <MediaFrame
              image={{
                ...photo,
                layout: { ...photo.layout, ratio: frameRatio, cardRatio: frameRatio },
              }}
              compact={compact}
              sizes={
                compact
                  ? '(max-width: 760px) calc(100vw - 48px), 45vw'
                  : '(max-width: 760px) calc(100vw - 48px), 80vw'
              }
            />
          </figure>
        ))}
      </div>
      {photos[index]?.caption && (
        <p className="gallery-caption">{photos[index].caption}</p>
      )}
      {many && (
        <div className="gallery-controls">
          <span
            aria-live="polite"
            aria-atomic="true"
          >
            {index + 1} / {photos.length}
          </span>
          <p>{t('Kaydır veya okları kullan')}</p>
          <div>
            <button
              type="button"
              aria-label={label + ' ' + t('— önceki fotoğraf')}
              aria-controls={id}
              disabled={index === 0}
              onClick={() => go('previous')}
            >
              ←
            </button>
            <button
              type="button"
              aria-label={label + ' ' + t('— sonraki fotoğraf')}
              aria-controls={id}
              disabled={index === photos.length - 1}
              onClick={() => go('next')}
            >
              →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
