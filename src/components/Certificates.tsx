import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { SectionTitle } from './Layout';
import { MediaFrame } from './MediaFrame';
import type { Certificate } from '../data/certificates';

export function CertificateDocument({ certificate }: { certificate: Certificate }) {
  const { t } = useI18n();
  return certificate.file.type === 'pdf' ? (
    <>
      <iframe
        title={certificate.name}
        src={certificate.file.src}
      />
      <a
        href={certificate.file.src}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t('PDF dosyasını aç')} ↗
      </a>
    </>
  ) : (
    <img
      className="certificate-full-image"
      src={certificate.file.src}
      alt={certificate.name}
    />
  );
}

function CertificatePreview({ certificate }: { certificate: Certificate }) {
  const { t } = useI18n();
  if (certificate.file.preview) return <MediaFrame image={certificate.file.preview} />;
  if (certificate.file.type === 'image') {
    return <MediaFrame image={{ src: certificate.file.src, alt: certificate.name }} />;
  }
  // PDF kapağı isteğe bağlıdır; kapak yoksa belgenin adı gösterilir.
  return (
    <div className="pdf-cover">
      <span>PDF</span>
      <strong>{certificate.name}</strong>
      <span>{t('Belgeyi görüntüle')} ↗</span>
    </div>
  );
}

function CertificateCard({
  certificate,
  onOpen,
}: {
  certificate: Certificate;
  onOpen: (certificate: Certificate, button: HTMLButtonElement) => void;
}) {
  const { t } = useI18n();
  return (
    <article className="certificate-card">
      <button
        className="certificate-open"
        type="button"
        aria-label={certificate.name + ' — ' + t('Belgeyi görüntüle')}
        onClick={(event) => onOpen(certificate, event.currentTarget)}
      >
        <CertificatePreview certificate={certificate} />
      </button>
      <div className="certificate-copy">
        <p>
          {certificate.issuer}
          {certificate.date ? ' · ' + certificate.date : ''}
        </p>
        <h3>{certificate.name}</h3>
        <p>{certificate.description}</p>
        {certificate.verifyUrl && (
          <a
            className="text-link"
            href={certificate.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('Sertifikayı doğrula')} ↗
          </a>
        )}
      </div>
    </article>
  );
}

export function Certificates() {
  const { t, content } = useI18n();
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (selected) {
      dialog.current?.showModal();
      dialog.current?.querySelector<HTMLButtonElement>('button')?.focus();
    }
  }, [selected]);

  const open = (certificate: Certificate, button: HTMLButtonElement) => {
    opener.current = button;
    setSelected(certificate);
  };
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    // Kapatınca klavye odağını belgeyi açan düğmeye geri ver.
    opener.current?.focus();
  };

  return (
    <section
      id="sertifikalar"
      tabIndex={-1}
      className="section certificates"
    >
      <SectionTitle
        number="04"
        label="SERTİFİKALARIM"
        title="Sertifikalar ve belgeler."
      />
      {content.certificates.length ? (
        <div className="certificate-grid">
          {content.certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onOpen={open}
            />
          ))}
        </div>
      ) : (
        <div className="certificates-empty">
          <p>{t('Eğitim ve sertifika çalışmalarımı bu alanda paylaşacağım.')}</p>
          <span>{t('Sertifikalar henüz eklenmedi.')}</span>
        </div>
      )}
      <dialog
        ref={dialog}
        className="certificate-viewer"
        aria-label={t('Sertifika görüntüleyicisi')}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="certificate-viewer-head">
          <strong>{selected?.name}</strong>
          <button
            type="button"
            onClick={close}
            aria-label={t('Belgeyi kapat')}
          >
            {t('Kapat')} ×
          </button>
        </div>
        {selected && <CertificateDocument certificate={selected} />}
      </dialog>
    </section>
  );
}
