// Bağımsız yerel önizleme üretir; sunucu başlatmaz veya siteyi yayımlamaz.
import { build } from 'vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const output = process.argv[2];
if (!output) throw new Error('Provide an absolute output HTML path.');
const temporary = resolve('.sites-runtime/light-preview-build');
await build({
  build: {
    outDir: temporary,
    emptyOutDir: true,
    rolldownOptions: { output: { codeSplitting: false } },
    chunkSizeWarningLimit: 2000,
  },
});
const assets = resolve(temporary, 'assets');
const files = readdirSync(assets);
const modules = files.filter((f) => f.endsWith('.js'));
if (modules.length !== 1)
  throw new Error('Preview requires one self-contained JS bundle.');
const mime = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
};
const data = (url) =>
  'data:' +
  mime[url.split('.').pop()] +
  ';base64,' +
  readFileSync(resolve('public', '.' + url)).toString('base64');
let js = readFileSync(resolve(assets, modules[0]), 'utf8');
js = js.replaceAll('location.pathname', 'globalThis.__PREVIEW_PATH__');
js = js.replace(
  /\/(?:projects|brand|certificates)\/[a-zA-Z0-9_/.\-]+\.(?:png|jpg|jpeg|webp|svg|pdf)/g,
  data,
);
for (const icon of ['/favicon-dark.svg', '/favicon-light.svg'])
  js = js.replaceAll(icon, data(icon));
js = js.replaceAll('</script', '<\\/script');
const preferenceBoot =
  readFileSync('index.html', 'utf8')
    .match(/<script>([\s\S]*?)<\/script>/)?.[1]
    .replaceAll('/favicon-dark.svg', data('/favicon-dark.svg'))
    .replaceAll('/favicon-light.svg', data('/favicon-light.svg')) ?? '';
const css = files
  .filter((f) => f.endsWith('.css'))
  .map((f) => readFileSync(resolve(assets, f), 'utf8'))
  .join('\n');
const boot = `
const initial=location.hash.startsWith('#/')?location.hash.slice(1):'/';
globalThis.__PREVIEW_PATH__=initial.split('#')[0]||'/';
const target=initial.split('#')[1];
if(target)setTimeout(()=>document.getElementById(target)?.scrollIntoView(),250);
document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;const href=a.getAttribute('href');if(href?.startsWith('data:image/')){e.preventDefault();const view=open('','_blank');if(view){view.document.title='Proje görseli';const img=view.document.createElement('img');img.src=href;img.style.cssText='max-width:100%;height:auto;display:block;margin:auto';view.document.body.style.cssText='margin:20px;background:#f6f4ef';view.document.body.append(img);}return;}if(!href||(!href.startsWith('/')&&!href.startsWith('#')))return;e.preventDefault();const dest=href.startsWith('#')?globalThis.__PREVIEW_PATH__+href:href;const path=dest.split('#')[0]||'/';const anchor=dest.split('#')[1];if((path.endsWith('/')?path.slice(0,-1):path)===(globalThis.__PREVIEW_PATH__.endsWith('/')?globalThis.__PREVIEW_PATH__.slice(0,-1):globalThis.__PREVIEW_PATH__)){history.replaceState(null,'','#'+path+(anchor?'#'+anchor:''));const el=document.getElementById(anchor||'top');if(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});el.focus?.({preventScroll:true});}}else{location.hash=path+(anchor?'#'+anchor:'');location.reload();}},true);
`;
writeFileSync(
  output,
  `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f6f4ef"><title>Emine Turan — TR / EN önizlemesi</title><link rel="icon" href="${data('/favicon.svg')}"><script>${preferenceBoot}</script><style>${css}</style></head><body><div id="root"></div><script>${boot}</script><script type="module">${js}</script></body></html>`,
);
console.log('Local preview exported: ' + output);
