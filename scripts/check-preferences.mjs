import fs from 'node:fs';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
try {
  const { PreferencesProvider, useI18n, localize } =
    await server.ssrLoadModule('/src/i18n.tsx');
  const { Home } = await server.ssrLoadModule('/src/components/Home.tsx');
  const { Header, Contact, Footer } = await server.ssrLoadModule(
    '/src/components/Layout.tsx',
  );
  const { ProjectPage } = await server.ssrLoadModule('/src/components/ProjectPage.tsx');
  const { ProjectIndex } = await server.ssrLoadModule('/src/components/Projects.tsx');
  const { Certificates, CertificateDocument } = await server.ssrLoadModule(
    '/src/components/Certificates.tsx',
  );
  const { certificates } = await server.ssrLoadModule('/src/data/certificates.ts');
  function Full() {
    const { content } = useI18n();
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(Header),
      React.createElement(Home),
      React.createElement(Contact),
      React.createElement(Footer),
      React.createElement(ProjectIndex),
      ...content.projects.map((project) =>
        React.createElement(ProjectPage, { project, key: project.slug }),
      ),
    );
  }
  for (const language of ['tr', 'en'])
    for (const theme of ['light', 'dark']) {
      const html = renderToStaticMarkup(
        React.createElement(
          PreferencesProvider,
          { initialLanguage: language, initialTheme: theme },
          React.createElement(Full),
        ),
      );
      assert.ok(
        html.includes(language === 'en' ? 'LinkedIn profile' : 'LinkedIn profilim'),
      );
      assert.ok(
        html.includes(language === 'en' ? 'Community experience' : 'Topluluk deneyimi'),
      );
      assert.ok(html.includes('GDG on Campus SAMU'));
      assert.ok(html.includes(language === 'en' ? '2 years' : '2 yıl'));
      assert.ok(html.includes(language === 'en' ? 'Certificates' : 'Sertifikalar'));
      assert.ok(html.includes('aria-pressed="true"'));
      assert.ok(html.includes('mailto:emineeturann06@gmail.com'));
      assert.ok(
        html.includes(
          language === 'en'
            ? theme === 'light'
              ? 'Switch to dark theme'
              : 'Switch to light theme'
            : theme === 'light'
              ? 'Koyu temaya geç'
              : 'Açık temaya geç',
        ),
      );
      const text = html
        .replace(/<svg\b[\s\S]*?<\/svg>/g, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ');
      fs.mkdirSync('.sites-runtime/checks', { recursive: true });
      fs.writeFileSync('.sites-runtime/checks/' + language + '-' + theme + '.txt', text);
      if (language === 'en')
        for (const label of [
          'Bana e-posta gönder',
          'Menüyü aç',
          'Benim katkım',
          'Projelerimi keşfet',
          'Sertifikalar henüz eklenmedi',
          'Çalışma alanlarım',
          'Yukarı dön',
        ])
          assert.ok(!html.includes(label), label);
    }
  assert.equal(certificates.length, 0);
  const entries = [
    {
      id: 'image-test',
      name: 'Belge',
      issuer: 'Kurum',
      description: 'Açıklama',
      file: { src: '/certificates/test.png', type: 'image' },
      en: { name: 'Document', issuer: 'Institution', description: 'Description' },
    },
    {
      id: 'pdf-test',
      name: 'PDF belge',
      issuer: 'Kurum',
      description: 'Açıklama',
      file: {
        src: '/certificates/test.pdf',
        type: 'pdf',
        preview: {
          src: '/certificates/cover.jpg',
          alt: 'Kapak',
          width: 1200,
          height: 800,
        },
      },
      verifyUrl: 'https://example.org/verify',
    },
  ];
  certificates.push(...entries);
  const fixture = renderToStaticMarkup(
    React.createElement(
      PreferencesProvider,
      { initialLanguage: 'en', initialTheme: 'dark' },
      React.createElement(Certificates),
    ),
  );
  assert.equal((fixture.match(/class="certificate-card"/g) ?? []).length, 2);
  assert.ok(fixture.includes('Document'));
  assert.ok(fixture.includes('/certificates/cover.jpg'));
  assert.ok(fixture.includes('https://example.org/verify'));
  certificates.splice(0);
  assert.ok(
    renderToStaticMarkup(
      React.createElement(CertificateDocument, { certificate: entries[0] }),
    ).includes('<img'),
  );
  assert.ok(
    renderToStaticMarkup(
      React.createElement(CertificateDocument, { certificate: entries[1] }),
    ).includes('<iframe'),
  );
  assert.equal(localize({ name: 'Türkçe', en: { name: '' } }, 'en').name, 'Türkçe');
  assert.equal(
    localize({ name: 'Türkçe', en: { name: 'English' } }, 'en').name,
    'English',
  );
  const index = fs.readFileSync('index.html', 'utf8');
  assert.ok(index.indexOf('emine.theme') < index.indexOf('</head>'));
  assert.ok(index.includes('prefers-color-scheme'));
  assert.ok(index.includes('emine.language'));
  for (const asset of [
    'brand/et-monogram.svg',
    'brand/et-monogram-dark.svg',
    'favicon-light.svg',
    'favicon-dark.svg',
  ])
    assert.ok(fs.existsSync('public/' + asset));
  console.log(
    'Passed four TR/EN × light/dark render states; translated labels/content, verified social link, GDG, empty certificates, image/PDF fixture rendering, translation fallback and first-paint preference bootstrap. No browser interaction tested.',
  );
} finally {
  await server.close();
}
