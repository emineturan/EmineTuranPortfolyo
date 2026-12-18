import { useI18n } from '../i18n';
import { PreferenceControls } from './Controls';
import { SocialLinks } from './Socials';
import { useEffect, useRef, useState } from 'react';

import { Brand } from './Brand';
export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className="arrow"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15M13 6l6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Header() {
  const {
    t,
    content: { profile, navigation },
  } = useI18n();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (innerWidth > 1200) setOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('resize', resize);
    };
  }, [open]);
  const jump = (id: string) => {
    setOpen(false);
    if (location.pathname === '/' || location.pathname === '') {
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        target?.focus({ preventScroll: true });
      });
    }
  };
  return (
    <>
      <a
        className="skip"
        href="#main"
      >
        {t('İçeriğe geç')}
      </a>
      <header className="header">
        <Brand />
        <nav
          className="desktop-nav"
          aria-label={t('Ana gezinme')}
        >
          {navigation.map((n) => (
            <a
              key={n.id}
              href={'/#' + n.id}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <PreferenceControls />
          <a
            className="header-contact"
            href={'mailto:' + profile.email}
          >
            {t('Bana e-posta gönder')}
            <Arrow diagonal />
          </a>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t(open ? 'Menüyü kapat' : 'Menüyü aç')}
            onClick={() => setOpen(!open)}
          >
            {t(open ? 'Kapat' : 'Menü')}
            <span>{open ? '−' : '+'}</span>
          </button>
        </div>
        <nav
          id="mobile-nav"
          ref={nav}
          hidden={!open}
          className="mobile-nav"
          aria-label={t('Mobil gezinme')}
        >
          {navigation.map((n) => (
            <a
              key={n.id}
              href={'/#' + n.id}
              onClick={() => jump(n.id)}
            >
              {n.label}
              <Arrow />
            </a>
          ))}
          <a
            className="mobile-email"
            href={'mailto:' + profile.email}
            onClick={() => setOpen(false)}
          >
            {t('Bana e-posta gönder')}
            <Arrow diagonal />
          </a>
        </nav>
      </header>
    </>
  );
}

export function Contact() {
  const {
    t,
    content: { profile },
  } = useI18n();
  return (
    <section
      id="iletisim"
      tabIndex={-1}
      className="contact section"
    >
      <div className="section-label">
        <span>{t('06 / İLETİŞİM')}</span>
        <span>{t('YENİ BİR FİKRİN BAŞLANGICI')}</span>
      </div>
      <div className="contact-body">
        <h2>
          {t('Birlikte neler')}
          <br />
          <span>{t('geliştirebiliriz?')}</span>
        </h2>
        <div className="contact-side">
          <p>
            {t(
              'Birlikte değer üreten projeler geliştirmek, yeni fikirleri konuşmak veya iş fırsatları için benimle iletişime geçebilirsin.',
            )}
          </p>
          <a
            className="button primary contact-email-button"
            href={'mailto:' + profile.email}
          >
            {t('Bana e-posta gönder')}
            <Arrow diagonal />
          </a>
          <a
            className="email"
            href={'mailto:' + profile.email}
          >
            {profile.email}
            <Arrow diagonal />
          </a>
          <SocialLinks />
          <p className="small">
            {t('İş fırsatları · Proje iş birlikleri · Bir merhaba')}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <Brand />
      <SocialLinks />
      <p>© {new Date().getFullYear()} Emine Turan</p>
      <span>{t('MERAKLA TASARLANDI. ÖZENLE GELİŞTİRİLDİ.')}</span>
      <a href="/#top">{t('Yukarı dön ↑')}</a>
    </footer>
  );
}

export function SectionTitle({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  const { t } = useI18n();
  return (
    <div className="section-heading">
      <p className="eyebrow">
        {number} / {t(label)}
      </p>
      <div className="section-heading-line">
        <h2>{t(title)}</h2>
        {description && <p>{t(description)}</p>}
      </div>
    </div>
  );
}
