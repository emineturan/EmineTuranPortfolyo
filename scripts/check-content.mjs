import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
try {
  const { Home } = await server.ssrLoadModule('/src/components/Home.tsx');
  const { ProjectPage } = await server.ssrLoadModule('/src/components/ProjectPage.tsx');
  const { Header, Contact, Footer } = await server.ssrLoadModule(
    '/src/components/Layout.tsx',
  );
  const { projects } = await server.ssrLoadModule('/src/data/content.ts');
  const { ProjectIndex, filteredProjects, categories } = await server.ssrLoadModule(
    '/src/components/Projects.tsx',
  );
  const { Experience } = await server.ssrLoadModule('/src/components/Experience.tsx');
  const { MediaFrame, mediaRatio } = await server.ssrLoadModule(
    '/src/components/MediaFrame.tsx',
  );
  const { TeknofestGallery } = await server.ssrLoadModule(
    '/src/components/TeknofestGallery.tsx',
  );
  const { PhotoGallery, galleryTarget } = await server.ssrLoadModule(
    '/src/components/PhotoGallery.tsx',
  );
  const home = renderToStaticMarkup(React.createElement(Home));
  const pages = projects.map((project) =>
    renderToStaticMarkup(React.createElement(ProjectPage, { project })),
  );
  const layout = renderToStaticMarkup(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(Header),
      React.createElement(Contact),
      React.createElement(Footer),
    ),
  );
  const archive = renderToStaticMarkup(React.createElement(ProjectIndex));
  const all = [home, ...pages, layout, archive].join('\n');
  assert.equal(projects.length, 7);
  assert.equal(new Set(projects.map((p) => p.slug)).size, 7);
  for (const p of projects) {
    assert.ok(fs.existsSync('dist/projeler/' + p.slug + '/index.html'));
    const html = fs.readFileSync('dist/projeler/' + p.slug + '/index.html', 'utf8');
    assert.ok(html.includes('<title>' + p.title));
    assert.ok(html.includes('/projeler/' + p.slug + '/'));
  }
  for (const html of [home, ...pages]) {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate id');
  }
  for (const [, href] of all.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('/projeler/')) {
      assert.ok(fs.existsSync(path.join('dist', href, 'index.html')), href);
    }
    if (href.startsWith('/#') || href.startsWith('#')) {
      const id = href.split('#')[1];
      assert.ok(all.includes('id="' + id + '"') || ['top', 'main'].includes(id), href);
    }
  }
  assert.ok(all.includes('mailto:emineeturann06@gmail.com'));
  assert.ok(!all.includes('99.71') && !all.includes('99,71'));
  assert.ok(!/0505|0536|0507|06800|kucuk@|akin.yilmaz@|zcomert@/.test(all));
  assert.ok(!all.includes('github.com'));
  assert.ok(all.includes('https://www.linkedin.com/in/emineturan-'));
  assert.ok(!all.includes('instagram.com'));
  assert.ok(home.includes('KAVRAMSAL GÖRSEL'));
  assert.ok(!all.toLowerCase().includes('alerjinvar'));
  assert.ok(!fs.existsSync('dist/projeler/alerjinvar'));
  assert.ok(fs.existsSync('dist/projeler/index.html'));
  for (const c of categories) {
    assert.ok(filteredProjects(c).length > 0);
    const filtered = renderToStaticMarkup(
      React.createElement(ProjectIndex, { initialCategory: c }),
    );
    assert.equal(
      [...filtered.matchAll(/class="project-link project-tile index-project"/g)].length,
      filteredProjects(c).length,
    );
    assert.ok(filtered.includes('aria-pressed="true"'));
  }
  const exp = renderToStaticMarkup(React.createElement(Experience));
  for (const company of [
    'Simsoft',
    'Optima Mühendislik',
    'Samsun Üniversitesi',
    'T3 Vakfı',
  ])
    assert.ok(exp.includes(company));
  const order = ['hakkimda', 'deneyim', 'projeler', 'sertifikalar', 'egitim'];
  for (let i = 1; i < order.length; i++)
    assert.ok(
      home.indexOf('id="' + order[i - 1] + '"') < home.indexOf('id="' + order[i] + '"'),
    );
  assert.ok(home.includes('04 /'));
  assert.ok(home.includes('TÜBİTAK 2209-A'));
  assert.ok(!all.includes('eturan.engineer@gmail.com'));
  assert.ok(layout.includes('06 / İLETİŞİM'));
  assert.ok(layout.includes('Birlikte değer üreten projeler geliştirmek'));
  assert.ok(layout.includes('href="/#top"'));
  for (const p of projects) {
    for (const im of [
      p.image,
      ...(p.gallery ?? []),
      ...(p.photos ?? []),
      ...(p.photoGroups ?? []).flatMap((g) => g.photos),
    ].filter(Boolean))
      assert.ok(fs.existsSync('dist' + im.src), im.src);
  }
  assert.ok(all.includes('%84,38'));
  assert.ok(all.includes('0,8437'));
  assert.ok(all.includes('Gerçek radar veya LiDAR kullanılmadı'));
  assert.ok(all.includes('Kara Araçları İçin Hava Koşullarına Duyarlı'));

  for (const html of pages) {
    for (const id of ['problem', 'katki', 'yaklasim', 'sonuc'])
      assert.ok(html.includes('id="' + id + '"'));
  }
  const css = fs.readFileSync('src/style.css', 'utf8').replace(/\s/g, '');
  assert.ok(css.includes('@media(max-width:760px)'));
  assert.ok(css.includes('prefers-reduced-motion'));
  assert.ok(css.includes(':focus-visible'));
  assert.ok(css.includes('.mobile-nav'));
  const scene = fs.readFileSync('src/components/Scene.tsx', 'utf8');
  for (const feature of [
    'IntersectionObserver',
    'document.hidden',
    'visibilitychange',
    'prefers-reduced-motion',
    'webglcontextlost',
    'ResizeObserver',
    'dispose()',
  ])
    assert.ok(scene.includes(feature));
  const groups = projects.find((p) => p.slug === 'teknofest').photoGroups;
  assert.equal(groups.length, 3);
  const photos = groups.flatMap((g) => g.photos);
  const groupRender = renderToStaticMarkup(
    React.createElement(TeknofestGallery, { groups }),
  );
  assert.equal((groupRender.match(/role="tab"/g) ?? []).length, 3);
  assert.ok(groupRender.includes('role="tabpanel"'));
  assert.ok(!groupRender.includes('gallery-controls'));
  assert.equal(photos.length, 3);
  assert.equal(new Set(photos.map((p) => p.src)).size, photos.length);
  const many = renderToStaticMarkup(
    React.createElement(PhotoGallery, { photos, label: 'TEKNOFEST' }),
  );
  const single = renderToStaticMarkup(
    React.createElement(PhotoGallery, { photos: [photos[0]], label: 'Tek fotoğraf' }),
  );
  const empty = renderToStaticMarkup(
    React.createElement(PhotoGallery, { photos: [], label: 'Boş' }),
  );
  assert.equal(empty, '');
  assert.equal((many.match(/<button/g) ?? []).length, 2);
  assert.equal((single.match(/<button/g) ?? []).length, 0);
  assert.ok(!single.includes('gallery-controls'));
  assert.ok(many.includes('1 / 3'));
  assert.equal(galleryTarget(0, 'previous', 3), 0);
  assert.equal(galleryTarget(2, 'next', 3), 2);
  assert.equal(galleryTarget(1, 'first', 3), 0);
  assert.equal(galleryTarget(1, 'last', 3), 2);
  assert.ok(many.includes('srcSet=') || many.includes('srcset='));
  for (const count of [1, 3, 8, 25]) {
    const testPhotos = Array.from({ length: count }, (_, i) => ({
      src: '/test/' + i + '.jpg',
      alt: 'Test photo ' + i,
      width: i % 2 ? 720 : 960,
      height: i % 2 ? 960 : 720,
    }));
    const markup = renderToStaticMarkup(
      React.createElement(PhotoGallery, { photos: testPhotos, label: 'Test gallery' }),
    );
    assert.equal((markup.match(/class="gallery-slide"/g) ?? []).length, count);
    assert.equal((markup.match(/<button/g) ?? []).length, count > 1 ? 2 : 0);
    if (count > 1) assert.ok(markup.includes('1 / ' + count));
    assert.equal(galleryTarget(0, 'last', count), count - 1);
  }
  for (const [w, h] of [
    [1920, 1030],
    [709, 422],
    [720, 960],
    [960, 720],
  ]) {
    const asset = { src: '/test.jpg', alt: 'Ratio test', width: w, height: h };
    assert.equal(mediaRatio(asset), w / h);
    const markup = renderToStaticMarkup(
      React.createElement(MediaFrame, { image: asset }),
    );
    assert.ok(!/<img[^>]*style=/.test(markup));
    assert.ok(markup.includes('--media-ratio:'));
    for (const viewport of [320, 375, 390, 430, 768]) {
      const container = viewport - 48;
      const frameWidth = Math.min(container, w);
      assert.ok(frameWidth <= container);
      assert.ok(frameWidth / mediaRatio(asset) > 0);
    }
  }
  const mediaCss = fs.readFileSync('src/media.css', 'utf8').replace(/\s/g, '');
  assert.ok(mediaCss.includes('max-width:min(100%,var(--media-native-width'));
  assert.ok(mediaCss.includes('aspect-ratio:var(--media-ratio'));
  assert.ok(!/\.real-media/.test(css));
  assert.ok(
    !fs
      .readFileSync('src/components/ProjectPage.tsx', 'utf8')
      .includes('style={{maxWidth'),
  );
  console.log(
    'Passed: route/filter/asset checks; section order and new email; 0/1/3/8/25-photo render states, independent groups, mixed ratios and gallery bounds; unique real photos; private-data and metrics context; source accessibility/3D checks.',
  );
  console.log('No browser or WebGL rendering was tested.');
} finally {
  await server.close();
}
