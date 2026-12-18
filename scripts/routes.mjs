import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'vite';
const origin = 'https://emine-turan-engineering.brightfinch5.chatgpt.site';
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
});
let projects;
try {
  ({ projects } = await server.ssrLoadModule('/src/data/content.ts'));
} finally {
  await server.close();
}
const routes = [
  [
    'projeler',
    'Tüm Projeler',
    'Emine Turan’ın yapay zekâ, görüntü işleme, web ve simülasyon çalışmaları.',
  ],
  ...projects.map((p) => ['projeler/' + p.slug, p.title, p.summary]),
];
const html = readFileSync('dist/index.html', 'utf8');
for (const [slug, title, desc] of routes) {
  mkdirSync('dist/' + slug, { recursive: true });
  const escaped = desc.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  // Etiketler alt satıra bölünse de SEO alanları doğru URL ve metinlerle güncellenir.
  const page = html
    .replace(/<title>.*?<\/title>/, '<title>' + title + ' — Emine Turan</title>')
    .replace(/(<meta\s+name="description"\s+content=")[^"]*/, '$1' + escaped)
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*/,
      '$1' + title + ' — Emine Turan',
    )
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*/, '$1' + escaped)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*/, '$1' + origin + '/' + slug + '/');
  writeFileSync('dist/' + slug + '/index.html', page);
}
writeFileSync('dist/404.html', html);
writeFileSync(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
);
writeFileSync(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    ['/', ...routes.map((r) => '/' + r[0] + '/')]
      .map((p) => '<url><loc>' + origin + p + '</loc></url>')
      .join('') +
    '</urlset>',
);
console.log(projects.length + ' proje URL’si, proje arşivi, 404 ve sitemap oluşturuldu.');
