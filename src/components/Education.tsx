import { useI18n } from '../i18n';
import { Arrow, SectionTitle } from './Layout';

export function Education() {
  const { t } = useI18n();
  return (
    <section
      id="egitim"
      tabIndex={-1}
      className="section research"
    >
      <SectionTitle
        number="05"
        label="EĞİTİM & ARAŞTIRMA"
        title="Öğrenmenin farklı yolları."
      />
      <div className="research-layout">
        <article className="education">
          <span className="eyebrow">{t('2022 — 2026 / LİSANS')}</span>
          <h3>
            {t('Samsun')}
            <br />
            {t('Üniversitesi')}
          </h3>
          <p>{t('Yazılım Mühendisliği')}</p>
          <span className="grade">
            3.18 <span>{t('/ 4.00 NOT ORTALAMASI')}</span>
          </span>
        </article>
        <div className="research-links">
          <a
            href="/projeler/teknofest/"
            className="research-item"
          >
            <span className="eyebrow">
              {t('2024 — 2025 / FİNALİST TAKIM ÇALIŞMALARI')}
            </span>
            <h3>
              {t('TEKNOFEST')}
              <Arrow diagonal />
            </h3>
            <p>
              {t(
                'Ulaşımda Yapay Zekâ, Havacılıkta Yapay Zekâ ve Savaşan İHA. Veri hazırlama, dokümantasyon ve görüntü ön işleme katkılarım.',
              )}
            </p>
          </a>
          <a
            href="/projeler/mikroorganizma/"
            className="research-item"
          >
            <span className="eyebrow">{t('ARAŞTIRMA / TÜBİTAK 2209-A')}</span>
            <h3>
              {t('TÜBİTAK 2209-A')}
              <Arrow diagonal />
            </h3>
            <p>
              {t(
                'Mikroorganizmaların tespiti ve sınıflandırılması üzerine derin öğrenme, API ve mobil uygulama bileşenlerini birleştiren çalışma.',
              )}
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
