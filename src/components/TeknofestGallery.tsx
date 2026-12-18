import { useI18n } from '../i18n';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { PhotoGroup } from '../data/content';
import { PhotoGallery } from './PhotoGallery';
export function TeknofestGallery({
  groups,
  compact = false,
}: {
  groups: PhotoGroup[];
  compact?: boolean;
}) {
  const { t } = useI18n();
  const available = groups.filter((g) => g.photos.length);
  const [selected, setSelected] = useState(available[0]?.id);
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const current = available.find((g) => g.id === selected) ?? available[0];
  if (!current) return null;
  const change = (group: PhotoGroup) => setSelected(group.id);
  const keyboard = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next =
      e.key === 'ArrowRight'
        ? (i + 1) % available.length
        : e.key === 'ArrowLeft'
          ? (i - 1 + available.length) % available.length
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? available.length - 1
              : null;
    if (next !== null) {
      e.preventDefault();
      change(available[next]);
      tabs.current?.querySelectorAll<HTMLButtonElement>('button')[next]?.focus();
    }
  };
  return (
    <div className="teknofest-galleries">
      <div
        className="gallery-project-tabs"
        ref={tabs}
        role="tablist"
        aria-label={t('TEKNOFEST çalışmalarını seç')}
      >
        {available.map((g, i) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            id={id + '-' + g.id}
            aria-controls={id + '-panel'}
            aria-selected={current.id === g.id}
            tabIndex={current.id === g.id ? 0 : -1}
            onClick={() => change(g)}
            onKeyDown={(e) => keyboard(e, i)}
          >
            {g.title}
            <span>
              {g.photos.length} {t('fotoğraf')}
            </span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={id + '-panel'}
        aria-labelledby={id + '-' + current.id}
      >
        <PhotoGallery
          key={current.id}
          photos={current.photos}
          label={current.title}
          compact={compact}
          ratio={current.ratio}
          cardRatio={current.cardRatio}
        />
      </div>
    </div>
  );
}
